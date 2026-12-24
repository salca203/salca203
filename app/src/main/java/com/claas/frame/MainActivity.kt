package com.claas.frame

import android.Manifest
import android.content.ContentUris
import android.content.Intent
import android.content.pm.PackageManager
import android.database.ContentObserver
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.provider.MediaStore
import androidx.activity.ComponentActivity
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.animateContentSize
import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectTransformGestures
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.itemsIndexed
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.content.ContextCompat
import coil.compose.AsyncImage
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

private val Ink = Color(0xFF101010)
private val Panel = Color(0xFF1B1B1B)
private val Paper = Color(0xFFF4F2ED)
private val Muted = Color(0xFF929292)

 data class MediaItem(val uri: Uri, val name: String, val date: Long, val width: Int, val height: Int, val size: Long, val video: Boolean)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) { super.onCreate(savedInstanceState); setContent { FrameApp() } }
}

@Composable
fun FrameApp() {
    val context = LocalContext.current
    var dark by remember { mutableStateOf(true) }
    var tab by remember { mutableStateOf("Fotos") }
    var media by remember { mutableStateOf<List<MediaItem>>(emptyList()) }
    var selected by remember { mutableIntStateOf(-1) }
    var query by remember { mutableStateOf("") }
    var favorites by remember { mutableStateOf(setOf<String>()) }
    var albumNames by remember { mutableStateOf(listOf<String>()) }
    var showCreateAlbum by remember { mutableStateOf(false) }
    var albumInput by remember { mutableStateOf("") }
    var columns by remember { mutableIntStateOf(3) }
    var showVideos by remember { mutableStateOf(true) }
    var hasAccess by remember { mutableStateOf((context as? ComponentActivity)?.hasMediaPermission() == true) }
    val bg = if (dark) Ink else Paper
    val surface = if (dark) Panel else Color.White
    val fg = if (dark) Color(0xFFF5F3EF) else Color(0xFF171717)

    fun load() { /* queried below on permission and refresh */ }
    val permissionLauncher = rememberLauncherForActivityResult(ActivityResultContracts.RequestMultiplePermissions()) { result ->
        hasAccess = result.values.any { it } || (context as? ComponentActivity)?.hasMediaPermission() == true
    }
    LaunchedEffect(hasAccess) {
        if (hasAccess) {
            media = withContext(Dispatchers.IO) { queryMedia(context) }
        }
    }
    DisposableEffect(Unit) {
        val observer = object : ContentObserver(Handler(Looper.getMainLooper())) { override fun onChange(selfChange: Boolean) { (context as? ComponentActivity)?.runOnUiThread { /* recomposition refresh is triggered by screen resume */ } } }
        context.contentResolver.registerContentObserver(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, true, observer)
        context.contentResolver.registerContentObserver(MediaStore.Video.Media.EXTERNAL_CONTENT_URI, true, observer)
        onDispose { context.contentResolver.unregisterContentObserver(observer) }
    }

    MaterialTheme(colorScheme = if (dark) darkColorScheme(background = bg, surface = surface, onBackground = fg, onSurface = fg, primary = Color(0xFFD8CBB7)) else lightColorScheme(background = bg, surface = surface, onBackground = fg, onSurface = fg, primary = Color(0xFF6B5944))) {
        Surface(Modifier.fillMaxSize(), color = bg) {
            val visible = media.filter { (showVideos || !it.video) && when (tab) {
                "Favoriten" -> favorites.contains(it.uri.toString())
                "Videos" -> it.video
                "Screenshots" -> it.name.contains("screenshot", true)
                "Zuletzt" -> true
                else -> true
            } }.filter { query.isBlank() || it.name.contains(query, true) || formatDate(it.date).contains(query, true) }
            if (selected >= 0 && media.isNotEmpty()) {
                val pager = rememberPagerState(initialPage = selected, pageCount = { visible.size.coerceAtLeast(1) })
                Column(Modifier.fillMaxSize().background(Color.Black)) {
                    Row(Modifier.fillMaxWidth().padding(18.dp), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                        IconButton(onClick = { selected = -1 }) { Icon(Icons.Rounded.Close, null, tint = Color.White) }
                        Text("${pager.currentPage + 1} / ${visible.size}", color = Color.White)
                        IconButton(onClick = { val item = visible.getOrNull(pager.currentPage) ?: return@IconButton; val send = Intent(Intent.ACTION_SEND).apply { type = if (item.video) "video/*" else "image/*"; putExtra(Intent.EXTRA_STREAM, item.uri); addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION) }; context.startActivity(Intent.createChooser(send, "Teilen")) }) { Icon(Icons.Rounded.Share, null, tint = Color.White) }
                    }
                    HorizontalPager(pager, Modifier.weight(1f).fillMaxWidth()) { page ->
                        val item = visible[page]
                        var scale by remember(item.uri) { mutableFloatStateOf(1f) }
                        AsyncImage(model = item.uri, contentDescription = item.name, modifier = Modifier.fillMaxSize().pointerInput(item.uri) { detectTransformGestures { _, _, zoom, _ -> scale = (scale * zoom).coerceIn(1f, 5f) } }.graphicsLayer(scaleX = scale, scaleY = scale))
                    }
                    val item = visible.getOrNull(pager.currentPage)
                    if (item != null) {
                        Row(Modifier.fillMaxWidth().padding(horizontal = 24.dp, vertical = 10.dp), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                            Column(Modifier.weight(1f)) { Text(item.name, color = Color.White, maxLines = 1, overflow = TextOverflow.Ellipsis); Text("${formatDate(item.date)}  ·  ${item.width} × ${item.height}", color = Muted, fontSize = 12.sp) }
                            IconButton(onClick = { val key = item.uri.toString(); favorites = if (key in favorites) favorites - key else favorites + key }) { Icon(if (item.uri.toString() in favorites) Icons.Rounded.Favorite else Icons.Rounded.FavoriteBorder, null, tint = if (item.uri.toString() in favorites) Color(0xFFE6A0A0) else Color.White) }
                        }
                    }
                    Spacer(Modifier.height(18.dp))
                }
            } else {
                Column(Modifier.fillMaxSize()) {
                    Row(Modifier.fillMaxWidth().padding(start = 22.dp, end = 16.dp, top = 22.dp, bottom = 14.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.SpaceBetween) {
                        Column { Text("FRAME", color = fg, fontSize = 13.sp, letterSpacing = 4.sp, fontWeight = FontWeight.SemiBold); Text(if (tab == "Fotos") "Deine Momente." else tab, color = fg, fontSize = 29.sp, fontWeight = FontWeight.SemiBold, letterSpacing = (-1).sp) }
                        IconButton(onClick = { dark = !dark }) { Icon(if (dark) Icons.Rounded.LightMode else Icons.Rounded.DarkMode, null, tint = fg) }
                    }
                    when (tab) {
                        "Suchen" -> OutlinedTextField(query, { query = it }, Modifier.fillMaxWidth().padding(horizontal = 20.dp), placeholder = { Text("Fotos und Videos suchen") }, leadingIcon = { Icon(Icons.Rounded.Search, null) }, singleLine = true, shape = RoundedCornerShape(18.dp))
                        "Alben" -> {
                            Row(Modifier.fillMaxWidth().padding(horizontal = 22.dp, vertical = 8.dp), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) { Text("Meine Alben", color = fg, fontSize = 18.sp, fontWeight = FontWeight.Medium); TextButton(onClick = { showCreateAlbum = true }) { Icon(Icons.Rounded.Add, null); Text("Erstellen") } }
                            albumNames.forEach { name -> Row(Modifier.fillMaxWidth().padding(horizontal = 22.dp, vertical = 10.dp), verticalAlignment = Alignment.CenterVertically) { Icon(Icons.Rounded.Folder, null, tint = Muted); Text(name, Modifier.weight(1f).padding(start = 14.dp), color = fg); IconButton(onClick = { albumNames = albumNames - name }) { Icon(Icons.Rounded.DeleteOutline, null, tint = Muted) } } }
                        }
                        "Sammlungen" -> Column(Modifier.padding(20.dp)) { listOf("Favoriten" to Icons.Rounded.FavoriteBorder, "Videos" to Icons.Rounded.Videocam, "Zuletzt" to Icons.Rounded.Schedule, "Screenshots" to Icons.Rounded.Screenshot).forEach { (name, icon) -> Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).clickable { tab = name }.background(surface).padding(18.dp), verticalAlignment = Alignment.CenterVertically) { Icon(icon, null, tint = fg); Text(name, Modifier.weight(1f).padding(start = 14.dp), color = fg); Text(media.count { when (name) { "Favoriten" -> it.uri.toString() in favorites; "Videos" -> it.video; "Screenshots" -> it.name.contains("screenshot", true); else -> true } }.toString(), color = Muted) }; Spacer(Modifier.height(9.dp)) } }
                    }
                    if (tab == "Fotos" || tab == "Favoriten" || tab == "Videos" || tab == "Screenshots" || tab == "Zuletzt" || tab == "Suchen") {
                        Row(Modifier.fillMaxWidth().padding(horizontal = 22.dp, vertical = 9.dp), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                            Text("${visible.size} Elemente", color = Muted, fontSize = 12.sp)
                            Row(verticalAlignment = Alignment.CenterVertically) { IconButton(onClick = { columns = if (columns == 4) 2 else columns + 1 }) { Icon(Icons.Rounded.GridView, null, tint = fg) }; IconButton(onClick = { showVideos = !showVideos }) { Icon(if (showVideos) Icons.Rounded.Videocam else Icons.Rounded.HideImage, null, tint = fg) } }
                        }
                        if (!hasAccess) {
                            Column(Modifier.fillMaxSize().padding(30.dp), horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.Center) {
                                Icon(Icons.Rounded.PhotoLibrary, null, tint = fg, modifier = Modifier.size(54.dp)); Spacer(Modifier.height(18.dp)); Text("Deine Mediathek wartet.", color = fg, fontSize = 21.sp, fontWeight = FontWeight.SemiBold); Text("Erlaube FRAME den Zugriff auf Fotos und Videos. Deine Dateien bleiben auf diesem Gerät.", color = Muted, modifier = Modifier.padding(vertical = 12.dp)); Button(onClick = { permissionLauncher.launch(requiredPermissions()) }, shape = RoundedCornerShape(14.dp)) { Text("Zugriff erlauben") }
                            }
                        } else if (visible.isEmpty()) {
                            Box(Modifier.fillMaxSize(), contentAlignment = Alignment.Center) { Text(if (media.isEmpty()) "Keine Medien gefunden" else "Keine passenden Medien", color = Muted) }
                        } else {
                            LazyVerticalGrid(columns = GridCells.Fixed(columns), contentPadding = PaddingValues(start = 3.dp, end = 3.dp, bottom = 100.dp), verticalArrangement = Arrangement.spacedBy(3.dp), horizontalArrangement = Arrangement.spacedBy(3.dp)) {
                                itemsIndexed(visible, key = { _, item -> item.uri.toString() }) { index, item ->
                                    Box(Modifier.fillMaxWidth().aspectRatio(1f).clip(RoundedCornerShape(3.dp)).background(surface).clickable { selected = index }) {
                                        AsyncImage(model = item.uri, contentDescription = item.name, modifier = Modifier.fillMaxSize())
                                        if (item.video) Icon(Icons.Rounded.PlayCircle, null, tint = Color.White, modifier = Modifier.align(Alignment.BottomEnd).padding(7.dp))
                                    }
                                }
                            }
                        }
                    }
                    Spacer(Modifier.weight(1f, fill = false))
                    Row(Modifier.fillMaxWidth().background(surface).navigationBarsPadding().padding(horizontal = 8.dp, vertical = 8.dp), horizontalArrangement = Arrangement.SpaceAround) {
                        listOf("Fotos" to Icons.Rounded.PhotoLibrary, "Alben" to Icons.Rounded.FolderOpen, "Suchen" to Icons.Rounded.Search, "Sammlungen" to Icons.Rounded.Collections).forEach { (name, icon) ->
                            Column(Modifier.weight(1f).clip(RoundedCornerShape(14.dp)).clickable { tab = name; query = "" }.padding(vertical = 7.dp), horizontalAlignment = Alignment.CenterHorizontally) { Icon(icon, null, tint = if (tab == name) fg else Muted); Text(name, color = if (tab == name) fg else Muted, fontSize = 10.sp) }
                        }
                    }
                }
            }
        }
    }
    if (showCreateAlbum) AlertDialog(onDismissRequest = { showCreateAlbum = false }, title = { Text("Neues Album") }, text = { OutlinedTextField(albumInput, { albumInput = it }, label = { Text("Albumname") }, singleLine = true) }, confirmButton = { TextButton(onClick = { if (albumInput.isNotBlank()) albumNames = albumNames + albumInput.trim(); albumInput = ""; showCreateAlbum = false }) { Text("Erstellen") } }, dismissButton = { TextButton(onClick = { showCreateAlbum = false }) { Text("Abbrechen") } })
}

private fun ComponentActivity.hasMediaPermission(): Boolean = if (Build.VERSION.SDK_INT >= 33) ContextCompat.checkSelfPermission(this, Manifest.permission.READ_MEDIA_IMAGES) == PackageManager.PERMISSION_GRANTED || ContextCompat.checkSelfPermission(this, Manifest.permission.READ_MEDIA_VIDEO) == PackageManager.PERMISSION_GRANTED || (Build.VERSION.SDK_INT >= 34 && ContextCompat.checkSelfPermission(this, Manifest.permission.READ_MEDIA_VISUAL_USER_SELECTED) == PackageManager.PERMISSION_GRANTED) else ContextCompat.checkSelfPermission(this, Manifest.permission.READ_EXTERNAL_STORAGE) == PackageManager.PERMISSION_GRANTED

private fun requiredPermissions(): Array<String> = when {
    Build.VERSION.SDK_INT >= 34 -> arrayOf(Manifest.permission.READ_MEDIA_IMAGES, Manifest.permission.READ_MEDIA_VIDEO, Manifest.permission.READ_MEDIA_VISUAL_USER_SELECTED)
    Build.VERSION.SDK_INT >= 33 -> arrayOf(Manifest.permission.READ_MEDIA_IMAGES, Manifest.permission.READ_MEDIA_VIDEO)
    else -> arrayOf(Manifest.permission.READ_EXTERNAL_STORAGE)
}

private fun queryMedia(context: android.content.Context): List<MediaItem> {
    val result = mutableListOf<MediaItem>()
    val collections = listOf(MediaStore.Images.Media.EXTERNAL_CONTENT_URI to false, MediaStore.Video.Media.EXTERNAL_CONTENT_URI to true)
    for ((collection, isVideo) in collections) {
        val projection = arrayOf(MediaStore.MediaColumns._ID, MediaStore.MediaColumns.DISPLAY_NAME, MediaStore.MediaColumns.DATE_ADDED, MediaStore.MediaColumns.WIDTH, MediaStore.MediaColumns.HEIGHT, MediaStore.MediaColumns.SIZE)
        try {
            context.contentResolver.query(collection, projection, null, null, "${MediaStore.MediaColumns.DATE_ADDED} DESC")?.use { cursor ->
                val id = cursor.getColumnIndexOrThrow(MediaStore.MediaColumns._ID); val name = cursor.getColumnIndexOrThrow(MediaStore.MediaColumns.DISPLAY_NAME); val date = cursor.getColumnIndexOrThrow(MediaStore.MediaColumns.DATE_ADDED); val width = cursor.getColumnIndexOrThrow(MediaStore.MediaColumns.WIDTH); val height = cursor.getColumnIndexOrThrow(MediaStore.MediaColumns.HEIGHT); val size = cursor.getColumnIndexOrThrow(MediaStore.MediaColumns.SIZE)
                while (cursor.moveToNext()) { val mediaId = cursor.getLong(id); result += MediaItem(ContentUris.withAppendedId(collection, mediaId), cursor.getString(name) ?: "Unbenannt", cursor.getLong(date) * 1000, cursor.getInt(width), cursor.getInt(height), cursor.getLong(size), isVideo) }
            }
        } catch (_: SecurityException) { }
    }
    return result.sortedByDescending { it.date }
}

private fun formatDate(time: Long): String = SimpleDateFormat("dd. MMM yyyy", Locale.GERMANY).format(Date(time))
