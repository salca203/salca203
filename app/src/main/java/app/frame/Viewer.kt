package app.frame

import android.content.Intent
import android.text.format.Formatter
import androidx.activity.compose.BackHandler
import androidx.compose.animation.*
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.outlined.ArrowBack
import androidx.compose.material.icons.filled.Favorite
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.outlined.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.input.pointer.positionChanged
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.unit.dp
import coil.compose.AsyncImage
import coil.request.ImageRequest
import java.text.DateFormat
import java.util.Date

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun Viewer(vm: Gallery, list: List<Media>, start: Long, close: () -> Unit) {
    if (list.isEmpty()) {
        LaunchedEffect(Unit) { close() }
        return
    }
    val context = LocalContext.current
    val haptic = LocalHapticFeedback.current
    val pager = rememberPagerState(initialPage = list.indexOfFirst { it.id == start }.coerceAtLeast(0)) { list.size }
    var chrome by remember { mutableStateOf(true) }
    var info by remember { mutableStateOf(false) }
    val current = list[pager.currentPage.coerceIn(0, list.lastIndex)]
    val favorite = current.id.toString() in vm.favorites
    BackHandler(onBack = close)

    Box(Modifier.fillMaxSize().background(Color.Black)) {
        HorizontalPager(state = pager, key = { list[it].id }) { page ->
            val m = list[page]
            Box(Modifier.fillMaxSize(), Alignment.Center) {
                ZoomImage(m) { chrome = !chrome }
                if (m.video) FilledIconButton(onClick = {
                    runCatching {
                        context.startActivity(Intent(Intent.ACTION_VIEW).setDataAndType(m.uri, "video/*")
                            .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION))
                    }
                }, Modifier.size(72.dp)) { Icon(Icons.Filled.PlayArrow, "Abspielen") }
            }
        }
        AnimatedVisibility(chrome, Modifier.align(Alignment.TopStart), enter = fadeIn(), exit = fadeOut()) {
            IconButton(onClick = close, Modifier.statusBarsPadding().padding(8.dp)) {
                Icon(Icons.AutoMirrored.Outlined.ArrowBack, "Zurück", tint = Color.White)
            }
        }
        AnimatedVisibility(chrome, Modifier.align(Alignment.BottomCenter), enter = fadeIn(), exit = fadeOut()) {
            Row(Modifier.fillMaxWidth().background(Color(0x99000000)).navigationBarsPadding().padding(8.dp), Arrangement.SpaceEvenly) {
                IconButton(onClick = {
                    val send = Intent(Intent.ACTION_SEND).setType(if (current.video) "video/*" else "image/*")
                        .putExtra(Intent.EXTRA_STREAM, current.uri).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                    context.startActivity(Intent.createChooser(send, null))
                }) { Icon(Icons.Outlined.Share, "Teilen", tint = Color.White) }
                val pop by animateFloatAsState(if (favorite) 1.25f else 1f, label = "favorite")
                IconButton(onClick = {
                    haptic.performHapticFeedback(HapticFeedbackType.LongPress)
                    vm.toggle(current)
                }) {
                    Icon(if (favorite) Icons.Filled.Favorite else Icons.Outlined.FavoriteBorder, "Favorit",
                        Modifier.graphicsLayer { scaleX = pop; scaleY = pop }, tint = Color.White)
                }
                IconButton(onClick = { info = true }) { Icon(Icons.Outlined.Info, "Info", tint = Color.White) }
            }
        }
    }
    if (info) ModalBottomSheet(onDismissRequest = { info = false }) {
        Column(Modifier.padding(24.dp)) {
            listOf(current.name, DateFormat.getDateTimeInstance().format(Date(current.date)),
                "${current.width} × ${current.height}", Formatter.formatFileSize(context, current.size)
            ).forEach { Text(it, Modifier.padding(vertical = 6.dp)) }
        }
    }
}

@Composable
private fun ZoomImage(m: Media, tap: () -> Unit) {
    var scale by remember { mutableFloatStateOf(1f) }
    var offset by remember { mutableStateOf(Offset.Zero) }
    val shown by animateFloatAsState(scale, label = "zoom")
    AsyncImage(
        ImageRequest.Builder(LocalContext.current).data(m.uri).size(4096).build(), m.name,
        Modifier.fillMaxSize()
            .pointerInput(m.id) {
                detectTapGestures(onTap = { tap() }, onDoubleTap = {
                    scale = if (scale > 1f) 1f else 2.5f
                    offset = Offset.Zero
                })
            }
            .pointerInput(m.id) {
                awaitEachGesture {
                    awaitFirstDown(requireUnconsumed = false)
                    do {
                        val event = awaitPointerEvent()
                        if (event.changes.size > 1 || scale > 1f) {
                            scale = (scale * event.calculateZoom()).coerceIn(1f, 5f)
                            val maxX = size.width * (scale - 1f) / 2f
                            val maxY = size.height * (scale - 1f) / 2f
                            val next = offset + event.calculatePan()
                            offset = Offset(next.x.coerceIn(-maxX, maxX), next.y.coerceIn(-maxY, maxY))
                            event.changes.forEach { if (it.positionChanged()) it.consume() }
                        }
                    } while (event.changes.any { it.pressed })
                }
            }
            .graphicsLayer { scaleX = shown; scaleY = shown; translationX = offset.x; translationY = offset.y }
    )
}
