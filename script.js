function upDate(previewPic) {
      console.log(previewPic);        // Vérifie que l'événement se déclenche
      console.log(previewPic.src);    // Vérifie la source de l'image
      console.log(previewPic.alt);    // Vérifie l'attribut alt

      // Modifier le texte
      document.getElementById('image').innerHTML = previewPic.alt;

      // Modifier l'image de fond
      document.getElementById('image').style.backgroundImage = "url('" + previewPic.src + "')";
    }

    function unDo() {
      // Remettre l'image de fond à vide
      document.getElementById('image').style.backgroundImage = "url('')";

      // Remettre le texte original
      document.getElementById('image').innerHTML = "Hover over an image below to display here";
    }