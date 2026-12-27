package app.frame

import android.Manifest.permission.*
import android.app.Activity
import android.content.Context
import android.content.pm.PackageManager
import android.os.Build
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.*
import androidx.compose.foundation.clickable
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.grid.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.outlined.ArrowBack
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.outlined.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.view.WindowCompat
import androidx.lifecycle.compose.LifecycleResumeEffect
import androidx.lifecycle.viewmodel.compose.viewModel
import coil.Coil
import coil.ImageLoader
import coil.compose.AsyncImage
import coil.decode.VideoFrameDecoder
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

class Palette(val bg: Long, val surface: Long, val text: Long, val muted: Long, val dark: Boolean)
val styles = linkedMapOf(
    "Graphit" to Palette(0xFF141517, 0xFF222427, 0xFFF2EEE8, 0xFF96989C, true),
    "Schwarz" to Palette(0xFF000000, 0xFF151515, 0xFFF5F3EF, 0xFF888888, true),
    "Papier" to Palette(0xFFFAF9F6, 0xFFEDECE8, 0xFF1C1D20, 0xFF6F7175, false),
    "Nebel" to Palette(0xFFF1F4F5, 0xFFE1E7E9, 0xFF1B262C, 0xFF5F6D74, false),
)

private val permissions = when {
    Build.VERSION.SDK_INT >= 34 -> arrayOf(READ_MEDIA_IMAGES, READ_MEDIA_VIDEO, READ_MEDIA_VISUAL_USER_SELECTED)
    Build.VERSION.SDK_INT >= 33 -> arrayOf(READ_MEDIA_IMAGES, READ_MEDIA_VIDEO)
    else -> arrayOf(READ_EXTERNAL_STORAGE)
}
private fun Context.canRead() = permissions.any { checkSelfPermission(it) == PackageManager.PERMISSION_GRANTED }
private fun Context.limited() = Build.VERSION.SDK_INT >= 34 &&
    checkSelfPermission(READ_MEDIA_IMAGES) != PackageManager.PERMISSION_GRANTED && canRead()

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        Coil.setImageLoader(ImageLoader.Builder(applicationContext)
            .components { add(VideoFrameDecoder.Factory()) }.crossfade(true).build())
        setContent { App(viewModel()) }
    }
}

@Composable
fun App(vm: Gallery) {
    val context = LocalContext.current
    val systemDark = isSystemInDarkTheme()
    val p = styles[vm.style] ?: styles.getValue(if (systemDark) "Graphit" else "Papier")
    val bg by animateColorAsState(Color(p.bg), label = "bg")
    val scheme = (if (p.dark) darkColorScheme() else lightColorScheme()).copy(
        background = bg, surface = bg, surfaceContainer = Color(p.surface), surfaceContainerLow = Color(p.surface),
        onBackground = Color(p.text), onSurface = Color(p.text), onSurfaceVariant = Color(p.muted),
        primary = Color(p.text), onPrimary = Color(p.bg),
        secondaryContainer = Color(p.surface), onSecondaryContainer = Color(p.text))

    var tab by rememberSaveable { mutableIntStateOf(0) }
    var group by rememberSaveable { mutableStateOf<String?>(null) }
    var search by rememberSaveable { mutableStateOf("") }
    var openId by rememberSaveable { mutableLongStateOf(0L) }
    var viewing by rememberSaveable { mutableStateOf(false) }
    var menu by remember { mutableStateOf(false) }
    var granted by remember { mutableStateOf(context.canRead()) }
    val ask = rememberLauncherForActivityResult(ActivityResultContracts.RequestMultiplePermissions()) {
        granted = context.canRead()
        if (granted) vm.load()
    }
    LifecycleResumeEffect(Unit) {
        granted = context.canRead()
        if (granted) vm.load()
        onPauseOrDispose {}
    }

    val smart: Map<String, (Media) -> Boolean> = linkedMapOf(
        "Favoriten" to { m: Media -> m.id.toString() in vm.favorites },
        "Videos" to { m: Media -> m.video },
        "Zuletzt hinzugefügt" to { m: Media -> m.added > System.currentTimeMillis() - 30L * 86_400_000 },
        "Screenshots" to { m: Media -> "screenshot" in m.path.lowercase() },
        "Panoramen" to { m: Media -> !m.video && m.height > 0 && m.width >= m.height * 2 },
    )
    val visible = remember(vm.items, vm.favorites, tab, group, search) {
        val format = SimpleDateFormat("dd.MM.yyyy LLLL yyyy", Locale.getDefault())
        when {
            tab == 0 -> vm.items
            tab == 2 -> vm.items.filter { m ->
                val kind = if (m.video) "video" else "foto"
                val fav = if (m.id.toString() in vm.favorites) "favorit" else ""
                val text = "${m.name} ${format.format(Date(m.date))} $kind $fav"
                search.trim().split(" ").all { text.contains(it, ignoreCase = true) }
            }
            group == null -> emptyList()
            tab == 1 -> vm.items.filter { it.album == group }
            else -> smart[group]?.let { vm.items.filter(it) } ?: emptyList()
        }
    }
    val view = LocalView.current
    SideEffect {
        WindowCompat.getInsetsController((view.context as Activity).window, view).apply {
            isAppearanceLightStatusBars = !p.dark && !viewing
            isAppearanceLightNavigationBars = !p.dark && !viewing
        }
    }

    MaterialTheme(colorScheme = scheme) {
        Box(Modifier.fillMaxSize()) {
            Scaffold(bottomBar = {
                NavigationBar(containerColor = bg) {
                    listOf("Fotos" to Icons.Outlined.Photo, "Alben" to Icons.Outlined.PhotoAlbum,
                        "Suchen" to Icons.Outlined.Search, "Sammlungen" to Icons.Outlined.CollectionsBookmark
                    ).forEachIndexed { i, (label, icon) ->
                        NavigationBarItem(selected = tab == i, onClick = { tab = i; group = null },
                            icon = { Icon(icon, null) }, label = { Text(label, maxLines = 1) })
                    }
                }
            }) { padding ->
                Column(Modifier.padding(padding).fillMaxSize()) {
                    Row(Modifier.padding(start = 16.dp, end = 4.dp, top = 12.dp, bottom = 8.dp), verticalAlignment = Alignment.CenterVertically) {
                        if (group != null) IconButton(onClick = { group = null }) { Icon(Icons.AutoMirrored.Outlined.ArrowBack, "Zurück") }
                        Text(group ?: listOf("Fotos", "Alben", "Suchen", "Sammlungen")[tab], Modifier.weight(1f),
                            fontSize = 32.sp, fontWeight = FontWeight.SemiBold, letterSpacing = (-0.5).sp, maxLines = 1)
                        IconButton(onClick = { vm.nextColumns() }) { Icon(Icons.Outlined.GridView, "Rastergröße") }
                        Box {
                            IconButton(onClick = { menu = true }) { Icon(Icons.Outlined.Palette, "Stil") }
                            DropdownMenu(expanded = menu, onDismissRequest = { menu = false }) {
                                (listOf("System") + styles.keys).forEach { name ->
                                    DropdownMenuItem(text = { Text(name) }, onClick = { vm.pickStyle(name); menu = false })
                                }
                            }
                        }
                    }
                    if (granted && context.limited()) TextButton(onClick = { ask.launch(permissions) }) { Text("Fotoauswahl ändern") }
                    when {
                        !granted -> Column(Modifier.fillMaxSize().padding(32.dp), Arrangement.Center, Alignment.CenterHorizontally) {
                            Text("FRAME zeigt die Fotos und Videos auf diesem Gerät. Nichts wird übertragen.")
                            Spacer(Modifier.height(24.dp))
                            Button(onClick = { ask.launch(permissions) }) { Text("Zugriff erlauben") }
                            TextButton(onClick = {
                                context.startActivity(android.content.Intent(android.provider.Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                                    android.net.Uri.fromParts("package", context.packageName, null)))
                            }) { Text("Einstellungen öffnen") }
                        }
                        tab == 1 && group == null -> LazyColumn {
                            items(vm.items.groupBy { it.album }.toList()) { (name, list) -> Entry(name, list) { group = name } }
                        }
                        tab == 3 && group == null -> LazyColumn {
                            items(smart.toList()) { (name, filter) -> Entry(name, vm.items.filter(filter)) { group = name } }
                        }
                        else -> {
                            if (tab == 2) OutlinedTextField(search, { search = it }, Modifier.fillMaxWidth().padding(16.dp, 0.dp),
                                placeholder = { Text("Name, Monat, Jahr, Video, Favorit") }, singleLine = true, shape = RoundedCornerShape(14.dp))
                            if (visible.isEmpty()) Text("Keine Medien gefunden", Modifier.padding(16.dp), color = Color(p.muted))
                            else Grid(visible, vm.columns) { openId = it.id; viewing = true }
                        }
                    }
                }
            }
            AnimatedVisibility(viewing, enter = fadeIn() + scaleIn(initialScale = 0.9f), exit = fadeOut() + scaleOut(targetScale = 0.9f)) {
                Viewer(vm, visible, openId) { viewing = false }
            }
        }
        BackHandler(group != null && !viewing) { group = null }
    }
}

@Composable
private fun Entry(name: String, list: List<Media>, open: () -> Unit) {
    Row(Modifier.fillMaxWidth().clickable(onClick = open).padding(16.dp, 10.dp), verticalAlignment = Alignment.CenterVertically) {
        AsyncImage(list.firstOrNull()?.uri, null, Modifier.size(72.dp).clip(RoundedCornerShape(10.dp)), contentScale = ContentScale.Crop)
        Column(Modifier.padding(start = 16.dp)) {
            Text(name, fontSize = 17.sp)
            Text("${list.size}", color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
    }
}

@Composable
private fun Grid(list: List<Media>, columns: Int, open: (Media) -> Unit) {
    val months = remember(list) {
        val format = SimpleDateFormat("LLLL yyyy", Locale.getDefault())
        list.groupBy { format.format(Date(it.date)) }
    }
    LazyVerticalGrid(GridCells.Fixed(columns), Modifier.fillMaxSize(),
        horizontalArrangement = Arrangement.spacedBy(2.dp), verticalArrangement = Arrangement.spacedBy(2.dp)) {
        months.forEach { (month, media) ->
            item(key = month, span = { GridItemSpan(maxLineSpan) }) {
                Text(month, Modifier.padding(16.dp, 24.dp, 16.dp, 8.dp), fontSize = 17.sp, fontWeight = FontWeight.SemiBold)
            }
            items(media, key = { it.id }) { m ->
                Box(Modifier.aspectRatio(1f).clickable { open(m) }) {
                    AsyncImage(m.uri, m.name, Modifier.fillMaxSize(), contentScale = ContentScale.Crop)
                    if (m.video) Icon(Icons.Filled.PlayArrow, "Video", Modifier.align(Alignment.BottomEnd).padding(4.dp), tint = Color.White)
                }
            }
        }
    }
}
