// Handles converting JSON data into HTML for each tile's size(small, medium and large)

//Handles loading jQuery templates dynamically from server
//and rendering them based upon tile data
var tileBinder = function () {
    var

    bind = function (tileDiv, data, renderer) {
        var tileName = tileDiv.attr('id');
        {
            var acctTemplates = [
                tmpl(tileName, 'Small', data),
                tmpl(tileName, 'Medium', data),
                tmpl(tileName, 'Large', data)
            ];
            tileDiv.data().templates = acctTemplates;
            tileDiv.data().tileData = data;
            renderer(tileDiv);
        }
    },

    // size : Small, Medium, Large
    tmpl = function (tileName, size, data) {
        var template = $('#' + tileName + 'Template_' + size);
        if (data != null)
            return template.tmpl(data);
        else
            return template.html();
    };

    return {
        bind: bind
    };
} ();
