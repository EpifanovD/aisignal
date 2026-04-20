
	
const changeHeight = () => {
	let  vh = window.innerHeight * 0.01;
	document.documentElement.style.setProperty('--vh', `${vh}px`);
}
changeHeight();

window.addEventListener('resize', () =>  {
	changeHeight();
});

	
$(function() {

    $('body').on('click', '[data-js-openchat]', (e) => {
        e.preventDefault();
        JustWidget.toggleWidget(true);
    });

    if ($('#card-slider').length) {

        var staggerDuration = 0.8;
        var animDuration = 0.30;

        const ease = "power2.out"

        const msgShowAnim = {
            opacity: 1
        }
        const msgHideAnim = {
            opacity: 0
        }

        gsap.defaults({
            /* immediateRender: true,  */
            /* overwrite: true */
        });

        gsap.config({
            force3D: true,
            nullTargetWarn: false,
            trialWarn: false,
        });

        gsap.defaults({
            ease: "power4.out"
        });

        function animateMe() {

            $('.slider').show();

            let tl = gsap.timeline();

            tl.to('#card-slider', {
                duration: animDuration,
                y: `-=61`
            }, '<+=0.8');

            tl.to('.ms-1', animDuration, msgShowAnim);

            tl.to('#card-slider', {
                duration: animDuration,
                y: `-=367`
            }, '<+=0.8');

            tl.to('.ms-2', animDuration, msgShowAnim, '<+=.1');

            tl.to('#card-slider', {
                duration: animDuration,
                y: `-=47`
            }, '<+=0.8');

            tl.to('.ms-3', animDuration, msgShowAnim, '<+=.1');

            tl.to('#card-slider', {
                duration: animDuration,
                y: `-=99`
            }, '<+=0.8');

            tl.to('.ms-4', animDuration, msgShowAnim, '<+=.1');

            tl.to('.ms-1', animDuration, msgHideAnim, '<+=.1');

            tl.to('.ms-2', animDuration, msgHideAnim, '<+=.1');

            tl.to('#card-slider', {
                duration: animDuration,
                y: `-=243`
            }, '<+=0.8');

            tl.to('.ms-5', animDuration, msgShowAnim, '<+=.1');

            tl.to('#card-slider', {
                duration: animDuration,
                y: `-=47`
            }, '<+=0.8');

            tl.to('.ms-6', animDuration, msgShowAnim, '<+=.1');

            tl.to('#card-slider', {
                duration: animDuration,
                y: `-=87`
            }, '<+=0.8');

            tl.to('.ms-7', animDuration, msgShowAnim, '<+=.1');

            tl.to('.ms-3', animDuration, msgHideAnim, '<+=.1');

            tl.to('.ms-4', animDuration, msgHideAnim, '<+=.1');

            tl.to('#card-slider', {
                duration: animDuration,
                y: `-=177`
            }, '<+=0.8');

            tl.to('.ms-5', animDuration, msgHideAnim, '<+=.1');

            tl.to('.ms-8', animDuration, msgShowAnim, '<+=.1');

            tl.to('#card-slider', {
                duration: animDuration,
                y: `-=113`
            }, '<+=0.8');

            tl.to('.ms-9', animDuration, msgShowAnim, '<+=.1');

            tl.to('#card-slider', {
                duration: animDuration,
                y: `-=73`
            }, '<+=0.8');

            tl.to('.ms-10', animDuration, msgShowAnim, '<+=.1');

            tl.to('.ms-6', animDuration, msgHideAnim, '<+=.1');

            tl.to('#card-slider', {
                duration: animDuration,
                y: `-=525`
            }, '<+=0.8');

            

            tl.to('.ms-7', animDuration, msgHideAnim, '<+=.1');

            tl.to('.ms-8', animDuration, msgHideAnim, '<+=.1');

            tl.to('.ms-9', animDuration, msgHideAnim, '<+=.1');

            tl.to('.ms-10', animDuration, msgHideAnim, '<+=.1');

            tl.to('.ms-11', animDuration, {
                opacity: 1,
                onComplete: function() {
                        
                    setTimeout(() => {
                        
                        tl.to('.ms-11 .img-wrap-main', animDuration, msgHideAnim)

                        tl.to('.img-secondary', animDuration * 1.3, {
                            opacity: 1,
                            x: -100,
                            onComplete: function() {
                                
                               /*  gsap.set('.slider', { y: 0, opacity: 1 });
                                tl.kill();
                                animateMe(); */
                            }
                        }, '>-=.2');

                        tl.to('.img-secondary', animDuration * 1.3, {
                            opacity: 0,
                            onComplete: function() {
                                
                                $('.slider').hide(0, () => {

                                    
                                    $('.img-secondary').removeAttr('style');
                                    $('.img-wrap-main').removeAttr('style');
                                    

                                    setTimeout(() => {
                                        $('.slider').removeAttr('style');
                                        tl.progress(0)
                                        tl.clear();
                                        /* tl.clear();
                                        tl = null; */
                                        animateMe();
                                    }, 200)
                                });
                            }
                        }, '>-=.1');

                    }, 2500);
                }
            }, '<+=.1');



            /* var yOffset = 0;
            var allVisibleHeight = 0;

            tl.fromTo(".slider-item", animDuration, {
                opacity: 0,
                y: '100%'
            }, {
                opacity: 1,
                y: 0,
                stagger: {
                    each: staggerDuration,
                    onComplete: function() {
                        
                        var meter = 440;//$('.slider').height();
                        var forseTranslate = true;
                        var slideIndex = this.targets()[0].dataset.slide;

                        var slidesToView = animMap[slideIndex-1].map((index) => {
                            return $(`[data-slide="${index}"]`);
                        });

                        var slidesToHide = (slideIndex > 1) ? animMap[slideIndex-2] : [];

                        var intersect = slidesToHide.filter(x => !animMap[slideIndex-1].includes(x));
                    
                        allVisibleHeight = 5 * slidesToView.length;

                        slidesToView.forEach((el) => {
                            allVisibleHeight += $(el).height();
                        });
                       
                        if (['0', '1', '2'].includes(slideIndex)) {
                            forseTranslate = false;
                        }
                        
                        if (allVisibleHeight >= meter || forseTranslate) {
                            yOffset = $(this.targets()[0]).height() + 5;
                        } else {
                            yOffset = 0;
                        }
                       
                        tl.to('#card-slider', {
                            duration: animDuration,
                            y: `-=${yOffset}`
                        }, '<+=0.1');
                                                
                        if (intersect.length) {
                            let slidesToHide = intersect.map((index) => {
                                return $(`[data-slide="${index}"]`);
                            });
                            
                            if (slidesToHide.length) {
                                tl.to(slidesToHide, animDuration, {
                                    opacity: 0,
                                    y: '-100%'
                                }, '<+=0.1.5')
                            }
                        }
                    }
                },
                onComplete: () => {

                    setTimeout(() => {
                        
                        tl.to('.slider', 0, {
                            opacity: 0,
                            onComplete: function() {
                               
                                gsap.set('.slider', { y: 0, opacity: 1 });
                                tl.kill();
                                animateMe();
                            }
                        });

                    }, 4000);
                }
            }) */
        }

        animateMe();

    }
    
    // if ($('.hero-destinations__fold').length) {

    //     gsap.registerPlugin(ScrollToPlugin);

    //     gsap.defaults({
    //         immediateRender: false
    //     });

    //     gsap.config({
    //         force3D: true,
    //         nullTargetWarn: false,
    //         trialWarn: false,
    //     });

    //     ScrollTrigger.config({
    //         limitCallbacks: true
    //     });

    //     let xDelta = 33;
    //     let yDelta = 17;

    //     const animDuration = 0.3;

    //     const timeLineImages = gsap.timeline();

    //     const destinyAnimation = {
    //         0: function(self, i, direction) {

    //             timeLineImages.to([document.querySelector('#slide-2')], animDuration, {
    //                 x: 100,
    //                 y: 0,
    //                 autoAlpha: 0,
    //             });

    //             timeLineImages.to([document.querySelector('#slide-1')], animDuration, {
    //                 x: 0,
    //                 y: 0
    //             }, `-=${animDuration}`);

    //             timeLineImages.to([document.querySelector('#man-n')], animDuration, {
    //                 autoAlpha: 1,
                
    //             }, `-=${animDuration}`);

    //             timeLineImages.to([document.querySelector('#man-n-2')], animDuration, {
    //                 autoAlpha: 0,
                    
    //             }, `-=${animDuration}`);

    //             timeLineImages.to([document.querySelector('#slide-3')], animDuration, {
    //                 x: 100,
    //                 y: 0,
    //                 autoAlpha: 0,
    //             });

            
                
    //         },
    //         1: function(self, i, direction) {
                
    //             timeLineImages.to([document.querySelector('#slide-1')], animDuration, {
    //                 x: -xDelta,
    //                 y: -yDelta
    //             });

    //             timeLineImages.to([document.querySelector('#slide-2')], animDuration, {
    //                 autoAlpha: 1,
    //                 display: 'block',
    //                 x: 70,
    //                 y: -100
    //             }, `-=${animDuration}`);
                
    //             timeLineImages.to([document.querySelector('#robot')], animDuration, {
    //                 autoAlpha: 0,
    //                 y: 60
    //             }, `-=${animDuration}`);

    //             timeLineImages.to([document.querySelector('#man-n-2')], animDuration, {
    //                 autoAlpha: 1,
                
    //             }, `-=${animDuration}`);

    //             timeLineImages.to([document.querySelector('#man-n')], animDuration, {
    //                 autoAlpha: 0,
                
    //             }, `-=${animDuration}`);

            
    //         },
    //         2: function(self, i, direction) {
    //             timeLineImages.to([document.querySelector('#man-n')], animDuration, {
    //                 autoAlpha: 0,
                
    //             });

    //             timeLineImages.to([document.querySelector('#man-n-2')], animDuration, {
    //                 autoAlpha: 0,
                    
    //             }, `-=${animDuration}`);

    //             timeLineImages.to([document.querySelector('#robot')], animDuration, {
    //                 autoAlpha: 1,
    //                 y: 0
    //             }, `-=${animDuration}`);

    //             timeLineImages.to([document.querySelector('#slide-1')], animDuration, {
    //                 x: -xDelta,
    //                 y: -yDelta
    //             }, `-=${animDuration}`);

    //             timeLineImages.to([document.querySelector('#slide-2')], animDuration, {
    //                 autoAlpha: 1,
    //                 display: 'block',
    //                 x: 70,
    //                 y: -100
    //             }, `-=${animDuration}`);

    //             timeLineImages.to([document.querySelector('#slide-3')], animDuration, {
    //                 x: 100,
    //                 y: 0,
    //                 autoAlpha: 0,
    //             }, `-=${animDuration}`);
    //         },
    //         3: function(self, i, direction) {

    //             timeLineImages.to([document.querySelector('#slide-3')], animDuration, {
    //                 x: 90,
    //                 y: -40,
    //                 autoAlpha: 1,
    //             });

    //             timeLineImages.to([document.querySelector('#slide-2')], animDuration, {
    //                 x: 40,
    //                 y: -140,
    //                 autoAlpha: 1,
    //             }, `-=${animDuration}`);

    //             timeLineImages.to([document.querySelector('#slide-1')], animDuration, {
    //                 x: -xDelta * 2,
    //                 y: -yDelta * 2
    //             }, `-=${animDuration}`);

    //         }
    //     }

    //     const isMobile = $('.m-trigger').is(':visible');

    //     let sliderListItems = document.querySelectorAll('.summary-tabs-item');
    //     let slidesScroller = isMobile ? document.querySelector(".hero-destinations__fold") : document.querySelector(".hero-destinations");

    //     let inc = isMobile ? 0.4 : 0.4;
        
    //     sliderListItems.forEach((landingSlide, i) => {
    //         let startPos = (window.innerHeight * inc) * i;
    //         let currentSlide = landingSlide;
    //         let linkST = ScrollTrigger.create({
    //             trigger: slidesScroller,
    //             pin: '.hero-destinations-pin',
    //             markers: false,

    //             start: () => {

    //                 return startPos + " start";
    //             },
    //             end: () => {
    //                 return "+=" + window.innerHeight * inc;
    //             },
    //             onEnter: self => {

    //                 if (sliderListItems[i - 1]) {
    //                     $(sliderListItems).removeClass('is--active');
    //                 }

    //                 $(currentSlide).addClass('is--active');
    //                 destinyAnimation[i].call(self, i, self.direction);
    //             },
    //             onEnterBack: self => {

    //                 if (sliderListItems[i + 1]) {
    //                     $(sliderListItems).removeClass('is--active');
    //                 }

    //                 $(currentSlide).addClass('is--active');
    //                 destinyAnimation[i].call(self, i, self.direction);
                
    //             }
    //         });

    //         landingSlide.addEventListener("click", e => {
    //             e.preventDefault();

    //             gsap.to(window, {
    //                 duration: 0.5, scrollTo: {y: linkST.start + 10, autoKill: true}, overwrite: "auto"
    //             });
    //         });

    //     });

    // }



    if ($('.hero__marquee').length) {

        gsap.config({
            force3D: true,
            nullTargetWarn: false,
            trialWarn: false,
        });

        gsap.defaults({
            ease: "power4.out"
        });

        let animation = gsap.timeline({
            repeat: -1
        });

        let targets = document.querySelectorAll(".hero__marquee-item")

        let duration = 0.8;
        let pause = 2;

        let stagger = duration + pause
        let repeatDelay = (stagger * (targets.length - 1)) + pause;
        
        function init() {
            /* gsap.set(targets, {
                autoAlpha: 0
            }); */
            
            animation.from(targets, {
                x: -40, 
                duration: duration, 
                opacity: 0, 
                stagger: {
                    each: stagger,
                    //repeat: -1,
                    repeatDelay: repeatDelay
                }})
                .to(targets, {
                    duration: duration, 
                    opacity: 1,
                    stagger: {
                        each: stagger,
                        //repeat: -1,
                        repeatDelay: repeatDelay,
                        onStart(target) {
                            const active = this._targets[0];
                            if (active == targets[targets.length - 1]) {
                                setTimeout(() => {
                                    animation.pause();
                                    setTimeout(() => {
                                        animation.resume();
                                    }, 3000)
                                }, 800)

                            }
                        },
                    }
                }, 0.01)
                .to(targets, {
                    x: 80, 
                    duration: duration, 
                    opacity: 0, 
                    stagger: {
                        each: stagger,
                        //repeat: -1,
                        repeatDelay: repeatDelay
                    }
                }, stagger);
        }

        init();

    }

	if (/yabrowser/.test(navigator.userAgent.toLowerCase())) {
		
		$('body').addClass('yabrowser');
	}

    // $.mask.definitions['~']='[78]';
	// $(".phone-mask").mask("~(999)999-99-99");

	//	$.fancybox.defaults.backFocus = false;

	$('.js-form-choice [name="connect"]').change(function(e){
        e.preventDefault();
		$(this).parents('form').find('.input-connection').removeClass('active').find('input').removeClass('error').val('');
		$(this).parents('form').find('.input-connection[data-connect='+$(this).attr('data-input')+']').addClass('active');
	});
	$('.js-form-choice [name="connect"]:checked').change();

	/**************************************************************
	СКРОЛЛ
	**************************************************************/
	$('body').on('click', '[data-scroll]', function(e){
        e.preventDefault();
		var hash = '#'+$(this).attr("data-scroll");
		
		$('html, body').stop().animate({
	        	scrollTop: $(hash).offset().top-100
	        }, 1000,'easeInOutExpo');
	});

	$(window).scroll(function(){
        var top_scroll = window.pageYOffset || document.documentElement.scrollTop;
      
    });

	/**************************************************************
	ПОПАПЫ
	**************************************************************/
	function openModal(popup_n) {
		$('.popup').fadeOut(800);
		
		let popup = $('.popup[data-popup="'+popup_n+'"]');
        $(popup).fadeIn(800); 
		$('body').addClass('noscroll');
	}
	function closeModal() {
		$('.popup').fadeOut(500);
		$('body').removeClass('noscroll');
	}

	$('body').on('click', '[data-open-popup]', function(e){
        e.preventDefault();
        
        openModal( $(this).attr('data-open-popup') );
	})		
	$('.js-popup-close').click(function(e){
		e.preventDefault();

		closeModal();
	})


	/**************************************************************
	меню
	**************************************************************/
	$('.js-open-nav').click(function(e){
		e.preventDefault();
		$(this).toggleClass('active');
		$('.js-navfix').toggleClass('active');
		$('body').toggleClass('noscroll');
	})
	$('.js-close-nav').click(function(e){
		e.preventDefault();
		$('.js-navfix').toggleClass('active');
		$('body').removeClass('noscroll');
	})


	/**************************************************************
	NAV
	**************************************************************/
	$('.js-nav-link').click(function (e) {
		e.preventDefault();
		let tab_name = $(this).attr('data-tab'),
			tabs = $(this).parents('.js-tabs');
			
		$(this).parents('.js-nav').find('.js-nav-link').removeClass('active');
		$(this).addClass('active');


		$(tabs).find('.js-tabs-content').removeClass("active").fadeOut(300).promise().done(function () {

			let ct = $(tabs).find('.js-tabs-content[data-tab*=' + tab_name + ']');
			$(ct).addClass("active").fadeIn(300);


		});
	})

	/**************************************************************
	FAQ
	**************************************************************/
	$(".js-faq-toggle").on("click", function (e) {
		e.preventDefault();
		// console.log(e);
		var content = $(this).next();
		var faq = $(this).parent();

		if (!faq.hasClass("active")) {
			$(this).parent('.js-faq').find(".js-faq-body").slideUp(300);
			$(this).parent('.js-faq').find(".js-faq-item").removeClass("active");
			content.slideDown(300);
		} else {
			content.slideUp(300);
		}

		faq.toggleClass("active");
	});

	/**************************************************************
	Выбор языка
	**************************************************************/
	$('.js-lang-open').click(function(e){
		e.preventDefault();
		
		$(this).parents('.js-lang').toggleClass('opened');
	})

	$(document).mouseup( function(e){ 
		
		var div = $( ".js-lang" ); 
		if ( !div.is(e.target) 
		    && div.has(e.target).length === 0 ) { 
				$('.js-lang').removeClass('opened');
		}
		
	});

	/**************************************************************
	DROP
	**************************************************************/	
	$(".js-drop-open").on("click", function (e) {
		e.preventDefault();
		
		$(this).parents('.js-drop-item').toggleClass('opened');
	});
	$('.js-drop-down a').on("click", function(e){
		let drop = $(this).parents('.js-drop-item');
		$(drop).removeClass('opened')
			.find('.js-drop-down li').removeClass('current')
			.find('a').removeClass('active');
		$(drop).find('.js-drop-open').text( $(this).text() );
		$(this).addClass('active').parent('li').addClass('current');
	});

	
	
	$(".js-link-toggle").click(function(e) {
        e.preventDefault();
        $(this).toggleClass('opened');
        $(this).prev('.js-content-toggle').toggleClass('opened');
    });
	$(".js-btn-toggle").click(function(e) {
        e.preventDefault();
        $(this).toggleClass('opened');
        $(this).parents('.js-item-toggle').find('.js-content-toggle').slideToggle();
    });


	var solutions_carousel = new Swiper(".js-solutions-carousel", {
		slidesPerView: 2.7,
		spaceBetween: 90,
		// centeredSlides: true,
		loop: false,
		speed: 500,
		breakpoints: {
			0: {
				slidesPerView: 1.1,
				spaceBetween: 20
			},
			609: {
				slidesPerView: 1.6,
				spaceBetween: 40
			},
			1024: {
				slidesPerView: 2.4,
				spaceBetween: 40
			},
			1200: {
				slidesPerView: 3,
				spaceBetween: 40
			},
			1400: {
				slidesPerView: 3,
				spaceBetween: 40
			},
			1770: {
				slidesPerView: 3,
				spaceBetween: 60
			}
		}
	});

	
	var advant_carousel = new Swiper(".js-advant-carousel", {
		slidesPerView: 2.7,
		spaceBetween: 80,
		// centeredSlides: true,
		loop: false,
		speed: 500,
		breakpoints: {
			0: {
				slidesPerView: 1.1,
				spaceBetween: 20
			},
			609: {
				slidesPerView: 1.7,
				spaceBetween: 40
			},
			768: {
				slidesPerView: 2.2,
				spaceBetween: 40
			},
			1024: {
				slidesPerView: 2.8,
				spaceBetween: 60
			},
			1200: {
				slidesPerView: 4,
				spaceBetween: 40
			},
			1400: {
				slidesPerView: 4,
				spaceBetween: 60
			},
			1770: {
				slidesPerView: 4,
				spaceBetween: 80
			}
		}
	});

	let swipertraders = $(".js-traders-carousel .swiper");
	if (swipertraders.length) {
		swipertraders.each(function () {
			var traders_carousel = new Swiper(this, {
				slidesPerView: 2,
				spaceBetween: 100,
				// centeredSlides: true,
				loop: true,
				speed: 500,
				navigation: {
					nextEl: $(this).parents(".js-traders-carousel").find(".swiper-button-next")[0],
					prevEl: $(this).parents(".js-traders-carousel").find(".swiper-button-prev")[0],
				},
				breakpoints: {
					0: {
						loop: false,
						slidesPerView: 1.1,
						spaceBetween: 20
					},
					360: {
						loop: false,
						slidesPerView: 1.25,
						spaceBetween: 20
					},
					768: {
						loop: false,
						slidesPerView: 1.5,
						spaceBetween: 30
					},
					1024: {
						loop: false,
						slidesPerView: 2,
						spaceBetween: 30
					},
					1400: {
						slidesPerView: 2,
						spaceBetween: 80
					},
					1770: {
						slidesPerView: 2,
						spaceBetween: 100
					}
				}
			});

		})
	}	


	
	let team_carousel = new Swiper('.js-team-carousel', {
		slidesPerView: 5,
		spaceBetween: 70,
		// loop: true,
		speed: 400,
		scrollbar: {
		  el: '.swiper-scrollbar',
		  draggable: true,
		},
		breakpoints: {
			0: {
				slidesPerView: 1,
				spaceBetween: 8
			},
			610: {
				slidesPerView: 2,
				spaceBetween: 20
			},
			768: {
				slidesPerView: 2,
				spaceBetween: 40
			},
			1024: {
				slidesPerView: 3,
				spaceBetween: 30
			},
			1200: {
				slidesPerView: 4,
				spaceBetween: 30
			},
			1400: {
				slidesPerView: 4,
				spaceBetween: 50
			},
			1770: {
				slidesPerView: 5,
				spaceBetween: 70
			}
		}
	});

	
	let blog_carousel = new Swiper('.js-blog-carousel', {
		slidesPerView: 3,
		spaceBetween: 90,
		// loop: true,
		speed: 400,
		scrollbar: {
		  el: '.swiper-scrollbar',
		  draggable: true,
		},
		breakpoints: {
			0: {
				loop: false,
				slidesPerView: 1.05,
				spaceBetween: 10
			},
			480: {
				loop: false,
				slidesPerView: 1.5,
				spaceBetween: 10
			},
			768: {
				slidesPerView: 2,
				spaceBetween: 30
			},
			1200: {
				slidesPerView: 3,
				spaceBetween: 30
			},
			1400: {
				slidesPerView: 3,
				spaceBetween: 60
			},
			1770: {
				slidesPerView: 3,
				spaceBetween: 90
			}
		}
	});

	let blogpro_carousel = new Swiper('.js-blogpro-carousel', {
		slidesPerView: 1.8,
		spaceBetween: 85,
		// loop: true,
		speed: 400,
		scrollbar: {
		  el: '.swiper-scrollbar',
		  draggable: true,
		},
		breakpoints: {
			0: {
				loop: false,
				slidesPerView: 1.05,
				spaceBetween: 10
			},
			480: {
				loop: false,
				slidesPerView: 1.5,
				spaceBetween: 10
			},
			768: {
				slidesPerView: 1.15,
				spaceBetween: 30
			},
			1024: {
				slidesPerView: 1.85,
				spaceBetween: 60
			},
			1770: {
				slidesPerView: 1.85,
				spaceBetween: 85
			}
		}
	});

	
	let nav_carousel = new Swiper('.js-nav-carousel', {
		slidesPerView: 5,
		spaceBetween: 40,
		// loop: true,
		speed: 400,
		scrollbar: {
		  el: '.swiper-scrollbar',
		  draggable: true,
		},
		breakpoints: {
			0: {
				loop: false,
				slidesPerView: 1.05,
				spaceBetween: 10
			},
			480: {
				loop: false,
				slidesPerView: 1.5,
				spaceBetween: 10
			},
			768: {
				slidesPerView: 1.15,
				spaceBetween: 30
			},
			1024: {
				slidesPerView: 4,
				spaceBetween: 40
			},
			1770: {
				slidesPerView: 5,
				spaceBetween: 40
			}
		}
	});
	
	let rules_carousel = new Swiper('.js-rules-carousel', {
		slidesPerView: 5,
		spaceBetween: 40,
		// loop: true,
		speed: 400,
		scrollbar: {
		  el: '.swiper-scrollbar',
		  draggable: true,
		},
		breakpoints: {
			0: {
				slidesPerView: 1.05,
				spaceBetween: 10
			},
			480: {
				slidesPerView: 1.5,
				spaceBetween: 30
			},
			768: {
				slidesPerView: 1.5,
				spaceBetween: 40
			},
			1024: {
				slidesPerView: 2,
				spaceBetween: 50
			},
			1400: {
				slidesPerView: 3,
				spaceBetween: 50
			},
			1770: {
				slidesPerView: 3,
				spaceBetween: 65
			}
		}
	});

	let tariff_carousel = new Swiper('.js-tariff-carousel', {
		slidesPerView: 4,
		spaceBetween: 60,
		// loop: true,
		speed: 400,
		breakpoints: {
			0: {
				slidesPerView: "auto",
				spaceBetween: 10
			},
			768: {
				slidesPerView: "auto",
				spaceBetween: 30
			},
			1200: {
				slidesPerView: 4,
				spaceBetween: 20
			},
			1770: {
				slidesPerView: 4,
				spaceBetween: 60
			}
		}
	});


	$('.js-counter-plus').click(function () {
		let counter = $(this).parents('.js-counter');
		let val = parseInt($(counter).find('.js-counter-value').text());
		if (Number.isNaN(val)) val = 0;
		val++;
		$(counter).find('.js-counter-value').text(val);
		$(counter).find('input').val( val );
	});	
	$('.js-counter-minus').click(function () {
		let counter = $(this).parents('.js-counter');
		let val = parseInt($(counter).find('.js-counter-value').text());
		if (Number.isNaN(val)) val = 0;
		val--; 
		val = val < 1 ? 1 : val;
		$(counter).find('.js-counter-value').text(val);
		$(counter).find('input').val(val);
	});

	$('.js-filters-item-toggle').click(function(e){
		e.preventDefault();

		$(this).toggleClass('opened').next('.js-filters-item-content').slideToggle();
	})

	
	let swiperSleder = $(".js-card-slider .swiper");
	if (swiperSleder.length) {
		swiperSleder.each(function () {
			var card_slider = new Swiper(this, {
				slidesPerView: 1,
				spaceBetween: 2,
				// centeredSlides: true,
				loop: false,
				speed: 500,
				navigation: {
					nextEl: $(this).parents(".js-card-slider").find(".swiper-button-next")[0],
					prevEl: $(this).parents(".js-card-slider").find(".swiper-button-prev")[0],
				}
			});

		})
	}	

	
	var solution_slider = new Swiper('.js-solution-slider', {
		slidesPerView: 1,
		spaceBetween: 1,
		// centeredSlides: true,
		loop: true,
		speed: 500,
		navigation: {
			nextEl: ".swiper-button-next",
			prevEl: ".swiper-button-prev",
		}
	});


	var technology_slider = new Swiper('.js-technology-slider', {
		slidesPerView: 1,
		spaceBetween: 15,
		// centeredSlides: true,
		loop: false,
		speed: 500,
		navigation: {
			nextEl: ".swiper-button-next",
			prevEl: ".swiper-button-prev",
		}
	});
	technology_slider.on('slideChange', function (e, i) {
		console.log(e.activeIndex);
		console.log(i);
	});

	$('.js-technology-link').click(function(e) {
		e.preventDefault();
		
		$(".js-technology-link").removeClass('active');
		$(this).addClass('active');
		technology_slider.slideTo( $(this).parent().index(),1000,false );
	});


	
	var choose_slider = new Swiper('.js-choose-slider', {
		slidesPerView: 1,
		spaceBetween: 0,
		// centeredSlides: true,
		loop: false,
		speed: 500,
		navigation: {
			nextEl: ".swiper-button-next",
			prevEl: ".swiper-button-prev",
		}
	});
	choose_slider.on('slideChange', function (e, i) {
		console.log(e.activeIndex);
		$(".js-choose-link").removeClass('active');
		$(".js-choose-nav li").eq(e.activeIndex).find('.js-choose-link').addClass('active');
		
		let tab = $('.js-choose-link.active').attr('data-tab');
		if (tab === 'all') {
			$('.js-choose-line').show();
		} else {
			$('.js-choose-line').hide();
			$('.js-choose-line[data-tab='+tab+']').show();
		}
	});

	$('.js-choose-link').click(function(e) {
		e.preventDefault();
		
		$(".js-choose-link").removeClass('active');
		$(this).addClass('active');
		choose_slider.slideTo( $(this).parent().index(),1000,false );

		let tab = $(this).attr('data-tab');
		if (tab === 'all') {
			$('.js-choose-line').show();
		} else {
			$('.js-choose-line').hide();
			$('.js-choose-line[data-tab='+tab+']').show();
		}
	});
	$('.js-choose-link[data-tab="1"]').click();
	

	var menu_selector = ".js-nav-list li"; 
	function navProgress() {
		
		let index = $(".js-nav-list li a.active").parent().index()+1,
			count = $(".js-nav-list li").length;
		let percent = 100 / count * index;	
		if (count != index) percent *= 0.8;
		$('.js-nav-progress').css('width', percent+'%');	
	}
	navProgress();
	function onScroll(){
		var scroll_top = window.pageYOffset || document.documentElement.scrollTop;
		
		$(".js-nav-list li a:not(.no-scroll)").each(function(){
			var hash = $(this).attr("href");
		
			var target = $(hash);
			if ( (target.offset().top - $('.js-nav-list').outerHeight()-20 <= scroll_top)  ) {
				$(menu_selector).find('a').removeClass("active");
				$(this).addClass("active");
				navProgress();
			} else {
				$(this).removeClass("active");
			
			}
		});
	}
	$(document).on("scroll", onScroll);
    $(".js-nav-list a").click(function(e){
    	if (!$(this).hasClass('no-scroll')) {
			e.preventDefault();
			$(document).off("scroll");
			$(menu_selector).removeClass("active");
			$(this).parent('li').addClass("active");
			var hash = $(this).attr("href");
			var target = $(hash);
			
			navProgress();
			$('html, body').stop().animate({
					scrollTop: target.offset().top /* - $('.js-nav-list').outerHeight() / 2 */
				}, 1500,'easeInOutExpo', function(){
					$(document).on("scroll", onScroll);
				}
			);
		}
    });

	function navFix() {
        var top_scroll = window.pageYOffset || document.documentElement.scrollTop;
		if ( $('.js-nav-box').length == 0) return;	
        
        if ( top_scroll > $('.js-nav-box').offset().top  && $(window).innerWidth() > 767)	{
			$('.js-nav-list').addClass('fixed');
		}
		else {
			$('.js-nav-list').removeClass('fixed');
		}
	}
	$('.js-nav-box').css('height', $('.js-nav-list').outerHeight()+'px');
	navFix();

	$(window).scroll(function(){
		navFix();
		
    });



	
	$(".js-show-pass").on("click", function (e) {
		e.preventDefault();

		if ($(this).hasClass('view')) {
			$(this).prev().attr('type', 'password');
		} else {
			$(this).prev().attr('type', 'text');
		}
		$(this).toggleClass('view')
	});
	
	/**************************************************************
	Скролл стилизация
	**************************************************************/	
	$(".content-scroll").mCustomScrollbar({
        scrollButtons:{
            enable:false
        },
        scrollInertia:50,
        horizontalScroll:false,
        autoDraggerLength:true,
        // autoHideScrollbar:true,
        advanced:{
            autoScrollOnFocus: false,autoExpandHorizontalScroll:true,updateOnContentResize:true}
    }); 
});





/**************************************************************
СТИЛИЗАЦИЯ ИНПУТОВ
**************************************************************/
// (function($) {
// 	$(function() {
// 		$('.styler').styler({
// 			selectSearch: true
// 		});
// 	});
// })(jQuery);
