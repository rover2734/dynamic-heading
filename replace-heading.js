<script>
(function() {
  // 1. Récupère la valeur du paramètre "kw"
  var kwValue = null;
  var query = window.location.search;
  if (query) {
    try {
      kwValue = new URLSearchParams(query).get('kw');
    } catch (e) {
      var match = query.match(/[?&]kw=([^&]*)/);
      kwValue = match ? decodeURIComponent(match[1].replace(/\+/g, ' ')) : null;
    }
  }
  // S'il n'y a pas de paramètre, on ne fait rien
  if (!kwValue) {
    return;
  }

  // 2. Insère une règle CSS pour cacher tous les H1 pendant le remplacement
  var styleEl = document.createElement('style');
  styleEl.innerHTML = 'h1 { visibility: hidden; }';
  document.head.appendChild(styleEl);

  // 3. Fonction pour remplacer le contenu du H1 et le rendre visible
  function replaceHeading() {
    // Sélectionne le premier H1 de la page (ou adaptez si besoin)
    var heading = document.querySelector('h1');
    // Si votre H1 possède une classe commune comme "text-left", vous pouvez utiliser:
    // var heading = document.querySelector('h1.text-left');
    if (heading) {
      // Remplace l'intégralité du contenu (y compris <br> et <span>)
      heading.innerHTML = kwValue;
      // Rétablit la visibilité du H1
      heading.style.visibility = 'visible';
      // Retire la règle CSS temporaire
      if (styleEl.parentNode) {
        styleEl.parentNode.removeChild(styleEl);
      }
      clearInterval(checkInterval);
    }
  }

  // 4. Tente le remplacement au chargement du DOM
  document.addEventListener('DOMContentLoaded', replaceHeading);
  // Et en boucle si le H1 est inséré plus tard par JavaScript
  var checkInterval = setInterval(replaceHeading, 100);
})();
</script>
