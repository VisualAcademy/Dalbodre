var sceneLayoutService = function () {
    var width,
        get = function () {
            width = $('#content').width();

            //scene1
            var pad = 6,
            r1H = 210,
            //small
            s1Sh = 93,
            s1Sh2 = 93,
            s1Sw = 240,
            //medium
            s1Mh = 197,
            s1Mw = 320,
            s1Mw2 = 250,
            //large
            s1Lh = 340,
            s1Lw = 405,

            items = { tiles:
                        [
                            { name: 'Notice Details',
                                tileId: 'Notice',

                                scenes: [
                                    { height: s1Mh, width: s1Mw, top: 0, left: 0, opacity: 1, size: 1, borderColor: '#5E1B6B', z: 0 },          // grid
                                    {height: 90, width: 210, top: 80, left: 250, size: 0, borderColor: '#5E1B6B', z: '2000', opacity: .5}     // cloud
                                ]
                            },

                            { name: 'Video',
                                tileId: 'Video',
                                formatter: tileFormatter.formatVideo,
                                scenes: [
                                    { height: s1Sh2, width: s1Sw, top: s1Sh + (pad * 1.8), left: s1Mw + s1Mw2 + (pad * 2), opacity: 1, size: 0, borderColor: '#CE0810', z: 0 },
                                    { height: 105, width: 250, top: 200, left: 0, size: 0, borderColor: '#CE0810', opacity: .65, z: '2000' }
                                ]
                            },

                            { name: 'Contact',
                                tileId: 'Contact',

                                chartColor: 'green',
                                scenes: [
                                    { height: s1Sh, width: s1Sw, top: 0, left: s1Mw + s1Mw2 + (pad * 2), opacity: 1, size: 0, borderColor: '#CE0810', z: 0 },
                                    { height: 90, width: 200, top: 60, left: 870, size: 0, borderColor: '#CE0810', opacity: .7 }
                                ]
                            },



                            { 
                                name: 'Photo',
                                tileId: 'Photo',

                                chartColor: 'red',
                                scenes: [
                                    { height: s1Mh, width: s1Mw2, top: 0, left: s1Mw + pad, opacity: 1, size: 1, borderColor: '#EF7632', z: 0 },
                                    { height: 200, width: 280, top: 0, left: 500, size: 1, borderColor: '#EF7632', z: '10000', opacity: 1 }
                                ]
                            },


    
                            // 제품소개
                            {name: 'Product',
                            tileId: 'Product',

                            scenes: [
                                    { height: s1Lh, width: s1Lw, top: r1H, left: 0, opacity: 1, size: 2, borderColor: '#00324B', z: 0 },
                                    { height: 205, width: 270, top: 240, left: 305, size: 1, borderColor: '#CE0810', opacity: .85, z: '5000' }
                                ]
                        },



                            { name: 'Map',
                                tileId: 'Map',

                                scenes: [
                                    { height: s1Lh, width: s1Lw, top: r1H, left: 418, opacity: 1, size: 2, borderColor: '#5DBBC0', z: 0 },
                                    { height: 90, width: 195, top: 40, left: 58, size: 0, borderColor: '#5DBBC0', opacity: .2, z: '100' }
                                ]
                            }

                    ]
            };

        return items;
    };
    
    // Public get 함수
    return {
        get: get
    };

} ();