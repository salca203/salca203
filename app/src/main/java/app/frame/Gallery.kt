package app.frame

import android.app.Application
import android.content.ContentUris
import android.content.Context
import android.database.ContentObserver
import android.net.Uri
import android.os.Handler
import android.os.Looper
import android.provider.MediaStore
import androidx.compose.runtime.*
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.*

data class Media(val id: Long, val uri: Uri, val name: String, val date: Long, val added: Long, val size: Long,
    val width: Int, val height: Int, val video: Boolean, val album: String, val path: String)

class Gallery(app: Application) : AndroidViewModel(app) {
    private val prefs = app.getSharedPreferences("frame", Context.MODE_PRIVATE)
    var items by mutableStateOf(emptyList<Media>()); private set
    var favorites by mutableStateOf(prefs.getStringSet("fav", emptySet())!!.toSet()); private set
    var style by mutableStateOf(prefs.getString("style", "System")!!); private set
    var columns by mutableIntStateOf(prefs.getInt("cols", 3)); private set
    private var job: Job? = null
    private val observer = object : ContentObserver(Handler(Looper.getMainLooper())) {
        override fun onChange(selfChange: Boolean) { load() }
    }
    init { app.contentResolver.registerContentObserver(MediaStore.Files.getContentUri("external"), true, observer) }
    override fun onCleared() { getApplication<Application>().contentResolver.unregisterContentObserver(observer) }

    fun load() {
        job?.cancel()
        job = viewModelScope.launch {
            delay(150)
            items = withContext(Dispatchers.IO) { runCatching { query() }.getOrDefault(emptyList()) }
        }
    }

    private fun query(): List<Media> {
        val columns = arrayOf("_id", "_display_name", "datetaken", "date_added", "_size", "width", "height",
            "media_type", "bucket_display_name", "_data")
        val out = mutableListOf<Media>()
        getApplication<Application>().contentResolver.query(
            MediaStore.Files.getContentUri("external"), columns, "media_type IN (1,3)", null, null
        )?.use { c ->
            while (c.moveToNext()) {
                val id = c.getLong(0)
                val video = c.getInt(7) == 3
                val base = if (video) MediaStore.Video.Media.EXTERNAL_CONTENT_URI else MediaStore.Images.Media.EXTERNAL_CONTENT_URI
                val added = c.getLong(3) * 1000
                out += Media(id, ContentUris.withAppendedId(base, id), c.getString(1) ?: "",
                    c.getLong(2).takeIf { it > 0 } ?: added, added, c.getLong(4), c.getInt(5), c.getInt(6),
                    video, c.getString(8) ?: "Intern", c.getString(9) ?: "")
            }
        }
        return out.sortedByDescending { it.date }
    }

    fun toggle(m: Media) {
        val key = m.id.toString()
        favorites = if (key in favorites) favorites - key else favorites + key
        prefs.edit().putStringSet("fav", favorites).apply()
    }
    fun pickStyle(name: String) { style = name; prefs.edit().putString("style", name).apply() }
    fun nextColumns() { columns = if (columns >= 4) 2 else columns + 1; prefs.edit().putInt("cols", columns).apply() }
}
