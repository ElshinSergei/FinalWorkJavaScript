import * as moviesApi from './moviesApi.js'


$('.btn-search').on('click', async function() {
    $('.pages').text('');
    $('.result').text('');
    $('.container-2').text('');

    let title = $('.title').val();
    let type = $('select').val();
    console.log(type);
    switch(type) {
        case '1': type = 'movie'; break;
        case '2': type = 'series'; break;
        case '3': type = 'episode'; break;
    }
    console.log(type);

    let data = await moviesApi.searchMovie(title, type);
    console.log(data);
    // console.log(data.Search[0].Title);

    if(data.Response === 'False') {
        alert('Movie not found');
    } else {
        for (let i = 0; i < data.Search.length; i++) {
              $('.result').append(`
           <div class="block">
           <div class="poster"><img class="img-result" src=${data.Search[i].Poster}></div>
           <div>
                <p>${data.Search[i].Type}<p>
                <h5 class="name">${data.Search[i].Title}</h5>
                <p>${data.Search[i].Year}</p>
                <button class="btn-details">Details</button>
           </div>
           </div>
        `);
    }


    $('.result').on('click', '.btn-details', async function() {
        console.log(data);
    $('.container-2').html('');

    let title = $(this).parent().find('.name').text();
     console.log(data);

    let id = data.Search.find(element => element.Title === title).imdbID;
    console.log(id);

    let info  = await moviesApi.viewDetails(id);

    let newDiv = $('.container-2').append(`
        <div class="details">
        <div class="poster2"><img class="img-details" src="${info.Poster}"></div>
    <div class="detail-01">
      <p>Title:<p>
      <p>Released:</p>
      <p>Genre:</p>
      <p>Country:</p>
      <p>Director:</p>
      <p>Writer:</p>
      <p>Actors:</p>
      <p>Awards:</p>
    </div>
     <div class="detail-02">
      <p>${info.Title}<p>
      <p>${info.Released}</p>
      <p>${info.Genre}</p>
      <p>${info.Country}</p>
      <p>${info.Director}</p>
      <p>${info.Writer}</p>
      <p>${info.Actors}</p>
      <p>${info.Awards}</p>
    </div>
    </div>
        `);

        newDiv[0].scrollIntoView();   // прокрутка до нового элемента
})

    $('input').val('');
}
})

