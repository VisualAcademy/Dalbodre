var tileFormatter = (function () {
    var
        formatVideo = function (tileDiv) {
            if (!Modernizr.video) return;
            var scene = tileDiv.data().scenes[0];
            var player = $('#VideoPlayer');
            var videoRatio = 2.43;
            var videoHeight = Math.round(scene.height * .75);
            var videoWidth = Math.round(videoHeight * videoRatio);
            if (videoWidth > scene.width) videoWidth = scene.width - 20;

            player.css({ height: videoHeight + 'px', width: videoWidth + 'px' });

            player.bind('click mousedown mouseup mousemove mouseenter mouseleave', function (e) {
                e.stopPropagation();
            });
        };

    return { formatVideo: formatVideo };
}());
