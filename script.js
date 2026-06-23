$(document).ready(function () {

    alert("JS Loaded!");

    $("#searchBtn").click(function () {

        let movie = $("#movieName").val();

        $.ajax({
            url :"https://www.omdbapi.com/?apikey=ec0266ef&s=" + movie,
            method : "GET",

            success: function(data){

    $("#movieContainer").empty();

    $.each(data.Search, function(index, m){

        console.log(m)

        let card = `
        <div class="card">
            <img src="${m.Poster}" width="200">

            <h2>${m.Title}</h2>

            <p>${m.Year}</p>

        </div>
        <hr>
        `;

        $("#movieContainer").append(card);

    });


            }
        })

        alert(movie);

    });

});
