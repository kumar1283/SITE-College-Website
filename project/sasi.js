$(function () {

    $('#searchBtn').on('click', function () {
        var q = $('#searchInput').val().trim();

        if (q) {
            alert('Searching for: ' + q);
        }
    });

    $('#searchInput').on('keydown', function (e) {
        if (e.key === 'Enter') {
            $('#searchBtn').trigger('click');
        }
    });

    $('#contactForm').on('submit', function (e) {
        e.preventDefault();

        var valid = true;

        $(this).find('[required]').each(function () {
            if ($(this).val().trim() === '') {
                $(this).addClass('is-invalid');
                valid = false;
            } else {
                $(this).removeClass('is-invalid');
            }
        });

        if (valid) {
            $('#formSuccess').removeClass('d-none');
            this.reset();
        }
    });

    $('#subscribeBtn').on('click', function () {

        var email = $('#subscribeEmail').val().trim();

        if (email && email.includes('@')) {
            $('#subscribeMsg').removeClass('d-none');
            $('#subscribeEmail').val('');
        } else {
            alert('Please enter a valid email');
        }
    });

    $('a[href^="#"]').on('click', function (e) {

        var target = $(this.getAttribute('href'));

        if (target.length) {
            e.preventDefault();

            $('html, body').animate({
                scrollTop: target.offset().top - 80
            }, 500);
        }
    });

    $(window).on('scroll', function () {

        var scrollPos = $(window).scrollTop() + 100;

        $('section[id]').each(function () {

            var top = $(this).offset().top;
            var bottom = top + $(this).outerHeight();

            if (top <= scrollPos && bottom > scrollPos) {

                var id = $(this).attr('id');

                $('.navbar-nav .nav-link').removeClass('active');

                $('.navbar-nav .nav-link[href="#' + id + '"]')
                    .addClass('active');
            }
        });
    });

});