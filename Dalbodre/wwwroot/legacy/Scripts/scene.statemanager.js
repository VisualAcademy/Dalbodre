// Creates tiles dynamically at runtime

// 런타임에 타일을 동적으로 생성
var sceneStateManager = function () {

    var sceneId = 1,
    animateSpeed = 760,
    tiles,

    init = function (args) {
        tiles = args.tiles;

        $(tiles).each(function (index) {
            // 타일 하나를 동적으로 생성
            var tileDiv = $('<div/>', { 'class': 'tile', 'text': this.name, 'id': this.tileId });
            tileDiv.css('border-top', '5px solid ' + this.scenes[sceneId].borderColor);
            tileDiv.data(this);

            moveTile(tileDiv, this.scenes[sceneId]);
            tileDiv.appendTo('#content'); // id=content 부분에 추가

            if (index < 8) {
                tileDiv.addClass('top-row');
            }

            // jQuery UI의 드래그앤드롭 위젯 사용
            tileDiv.draggable({ opacity: 0.9, zIndex: 5000, revert: 'invalid', revertDuration: 500 });
            tileDiv.droppable({
                tolerance: 'pointer',
                drop: function (event, ui) {
                    swapTiles(ui.draggable, $(this));
                }
            });
        });

        $('#left').click(slideRight);
        $('#right').click(slideLeft);
    },


    renderTiles = function () {
        renderDefaultTiles();
    },

    renderDefaultTiles = function () {
        $('#Notice, #Photo, #Contact, #Map, #Product, #Video').each(function () {
            if ($(this).data().templates == null) {
                var tileDiv = $(this);
                tileBinder.bind(tileDiv, null, tileRenderer.render);
            }
        });
    },

    swapTiles = function (source, target) {
        var sourceScene = source.data().scenes[sceneId];
        var targetScene = target.data().scenes[sceneId];

        moveTile(target, sourceScene);
        moveTile(source, targetScene);

        swapScenes(sourceScene, targetScene);

        if (sceneId == 0) {
            //handle top row scrolling
            var sourceTopRow = source.hasClass('top-row');
            var targetTopRow = target.hasClass('top-row');
            if (sourceTopRow && !targetTopRow) {
                source.removeClass('top-row');
                target.addClass('top-row');
            } else if (!sourceTopRow && targetTopRow) {
                target.removeClass('top-row');
                source.addClass('top-row');
            }
        }

        //resize
        var sourceSize = sourceScene.size;
        var targetSize = targetScene.size;
        if (sourceSize != targetSize) {

            target.data().scenes[sceneId].size = sourceSize;
            source.data().scenes[sceneId].size = targetSize;

            tileRenderer.render(target);
            tileRenderer.render(source);
        }
    },

    slideLeft = function () {
        $('.top-row').animate({ 'left': '-=250px' }, 800, function () {
            $(this).data().scenes[sceneId].left -= 250;
        });
    },

    slideRight = function () {
        $('.top-row').animate({ 'left': '+=250px' }, 800, function () {
            $(this).data().scenes[sceneId].left += 250;
        });
    },


    // 클라우드 및 그리드 보기 전환
    changeScene = function () {
        if (sceneId == 0) {
            sceneId = 1;
            $('.scroller').hide();
            $('#gridButton').delay(Math.floor(Math.random() * 450)).attr('disabled', false).addClass('enabled');
            $('#cloudButton').delay(Math.floor(Math.random() * 450)).attr('disabled', true).removeClass('enabled');

        } else if (sceneId == 1) {
            sceneId = 0;
            $('.scroller').show();
            $('#cloudButton').attr('disabled', false).addClass('enabled');
            $('#gridButton').attr('disabled', true).removeClass('enabled');
        }

        $('.tile').each(function () {
            var tile = $(this);
            moveTile(tile, tile.data().scenes[sceneId]);
            tileRenderer.render(tile, sceneId);
        });
    },

    // 그리드레이아웃 <-> 클라우드 이동시 효과
    moveTile = function (tile, scene) {
        tile.animate({
            opacity: scene.opacity,
            top: scene.top,
            left: scene.left,
            height: scene.height,
            width: scene.width,
            zIndex: scene.z
        },
            {
                duration: animateSpeed,
                easing: "easeInOutExpo",
                step: function () { },
                complete: function () { }
            });
    },


    swapScenes = function (source, target) {
        var top = source.top,
            left = source.left,
            height = source.height,
            width = source.width,
            opacity = source.opacity,
            zindex = source.zindex;

        source.top = target.top;
        source.left = target.left;
        source.height = target.height;
        source.width = target.width;
        source.opacity = target.opacity;
        source.zindex = target.zindex;

        target.top = top;
        target.left = left;
        target.height = height;
        target.width = width;
        target.opacity = opacity;
        target.zindex = zindex;
    };

    return {
        init: init,
        changeScene: changeScene,
        getTiles: function () { return tiles; },
        renderTiles: renderTiles
    };

} ();
