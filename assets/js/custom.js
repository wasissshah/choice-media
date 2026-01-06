jQuery(document).ready(function($){
    $('.videos').slick({
        infinite: true,
        centerMode: true,
        centerPadding: '60px',
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: true,
        dots: false,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    });
    $('.reviews-slider').slick({
        infinite: true,
        centerPadding: '60px',
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: true,
        dots: false,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    });


    $('.btn_play').on('click', function() {
        const $btn = $(this);
        const $wrapper = $btn.closest('.video-wrapper');
        const $video = $wrapper.find('video');
        const videoEl = $video[0];

        if (videoEl.paused || videoEl.ended) {
            // Play: show controls, hide play button
            $video.attr('controls', 'controls'); // enable native controls
            $btn.hide(); // or .fadeOut()
            videoEl.play().catch(e => {
                console.warn('Play failed (e.g., autoplay policy):', e);
                // Fallback: keep button visible
                $btn.show();
                $video.removeAttr('controls');
            });
        } else {
            // Pause: hide controls, show play button
            videoEl.pause();
            $btn.show(); // or .fadeIn()
            $video.removeAttr('controls');
        }
    });

    // Optional: If user pauses using native controls, sync UI
    $('video').on('pause pause ended', function() {
        const $wrapper = $(this).closest('.video-wrapper');
        $wrapper.find('.btn_play').show();
        $(this).removeAttr('controls');
    });

    // Optional: If user plays via native controls (e.g., seek & play), hide btn
    $('video').on('play', function() {
        const $wrapper = $(this).closest('.video-wrapper');
        $wrapper.find('.btn_play').hide();
    });
});