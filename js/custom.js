new WOW({offset: 30}).init();

$(document).on('click', '.tariff__item', function (){

    $('.profit').removeClass('profit');
    $(this).addClass('profit');
})
