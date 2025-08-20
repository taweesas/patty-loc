/*!
  * Patty-Loc v1.0.0 (https://code.teenoinoi.com/)
  */
(function ( $ ) {

    $.fn.geolocation = function(options) {
        defaults = {
            coord: '',
            seperate: ', '
        };

        var opts = $.extend({}, defaults, options);

        _this = this;

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(function (position) {
                if (opts.coord == 'latitude') {
                    _this.val(`${position.coords.latitude}`);
                } else if (opts.coord == 'longitude') {
                    _this.val(`${position.coords.longitude}`);
                } else {
                    _this.val(`${position.coords.latitude}${opts.seperate}${position.coords.longitude}`);
                }
                if (options.onLocated !== undefined) {
                    options.onLocated(position);
                }
            });
        }

        return _this;
    }

}( jQuery ));