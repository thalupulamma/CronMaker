(function($){
    /*
     * import javascript file(s).
     */
    $.extend(true,
    {
        importJS : function(url) {
			var script = document.createElement('script');
			script.type = 'text/javascript';
			script.src = url;
			$("head").append(script);
        }
    });

})(jQuery);

$.importJS("js/jquery.tmpl.js");

