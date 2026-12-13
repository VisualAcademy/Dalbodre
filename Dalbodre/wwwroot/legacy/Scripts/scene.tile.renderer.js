// Renders different tile sizes based on position

var tileRenderer = function () {

    var render = function (tileDiv, sceneId) {
        if (sceneId == null) {
            sceneId = 0; // 기본은 그리드(0), 클라우드(1)
        }
        var size = tileDiv.data().scenes[sceneId].size,
            template = tileDiv.data().templates[size],
            formatterFunc = tileDiv.data().formatter;
        
        tileDiv.html(template);
        if (formatterFunc != null) {
            formatterFunc(tileDiv);
        }
    };

    return {
        render: render
    };

} ();




