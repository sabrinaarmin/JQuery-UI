// JQ UI
  $(document).ready(function(){
    var availableTopic = [
      "ActionScript",
      "AppleScript",
      "Asp",
      "BASIC",
      "C",
      "C++",
      "Clojure",
      "COBOL",
      "ColdFusion",
      "Erlang",
      "Fortran",
      "Groovy",
      "Haskell",
      "Java",
      "JavaScript",
      "Lisp",
      "Perl",
      "PHP",
      "Python",
      "Ruby",
      "Scala",
      "Scheme"
    ];
    $( "#topic" ).autocomplete({
      source: availableTopic
    });

    $( "#draggable" ).draggable();
    $( "#accordion" ).accordion();
   
  })