// Start-up logic and animations
var startup = (function () {
    function init() {
        var defaultPositions = sceneLayoutService.get();
        $('#gridButton, #cloudButton').click(function () {
            sceneStateManager.changeScene();
        });
        sceneStateManager.init(defaultPositions);
        sceneStateManager.renderTiles();

        setTimeout(function () {
            $('#aaglogo').delay(500).fadeIn('slow');
            $('.tile').fadeIn(360, 'easeInCubic');
        }, 1000);

        var sceneChangeTimer = setInterval(function () {
            if ($('#Notice').data().templates != undefined && $('#Photo').data().templates != undefined) {
                clearInterval(sceneChangeTimer);
                sceneStateManager.changeScene();
                $('.scroller').delay(1000).each(function () {
                    $(this).fadeIn('slow', 'easeInCubic');
                });
            }
        }, 2000);
    }
    return { init: init };
}());
