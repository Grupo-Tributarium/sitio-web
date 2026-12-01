/* Formulario de Kommo CRM.
   Es el código de instalación de Kommo, pero en un archivo propio (la CSP no permite scripts en línea).
   El sitio cambia de vista sin recargar, así que el formulario se vuelve a montar cada vez que aparece. */
(function () {
  var CFG = { id: '1738767', hash: '15cbedc13ad8f04995a5264cbe460c8b', locale: 'es' };
  var SRC = 'https://forms.kommo.com/forms/assets/js/amoforms.js?1796141680';

  window.mountKommoForm = function (box) {
    if (!box) return;
    var a = window, o = 'amo_forms_';
    a[o + 'params'] = a[o + 'params'] || { setMeta: function (p) { this.params = (this.params || []).concat([p]); } };
    a[o + 'load'] = a[o + 'load'] || function (f) { a[o + 'load'].f = (a[o + 'load'].f || []).concat([f]); };
    a[o + 'loaded'] = a[o + 'loaded'] || function (f, k) { a[o + 'loaded'].f = (a[o + 'loaded'].f || []).concat([[f, k]]); };
    a[o + 'load'](CFG);
    var s = document.createElement('script');
    s.id = 'amoforms_script_' + CFG.id;
    s.async = true;
    s.charset = 'utf-8';
    s.src = SRC;
    box.appendChild(s);
  };
})();
