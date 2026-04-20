(function () {
    var LEADFORMS_HOST = "https://quiz.leadforms.ru";
    window.Leadforms = new Leadforms();


    function getCookie(name) {
        var matches = document.cookie.match(new RegExp(
            "(?:^|; )" + name.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1') + "=([^;]*)"
        ));
        return matches ? decodeURIComponent(matches[1]) : undefined;
    }

    function Leadforms() {
        var modal, defaultQuizId, template = 'default', me = this, quizes = {}, stack = {}, quizesBot = {};

        window.addEventListener("message", receiveMessage, false);

        function receiveMessage(event)
        {
            if(event.data && event.data.eventName === "close_quiz"){
                hideModal(event.data.quizId)
            }
            if(event.data && event.data.eventName === "quizLoaded"){
                var quizId = event.data.quizId;
                var quizModal = quizes[quizId];

                if (quizModal) {
                    if(event.data.isNewTheme){
                        quizes[quizId].childNodes[0].className = 'Leadforms__modal is_new';
                    }else{
                        quizes[quizId].childNodes[0].className = 'Leadforms__modal is_old'
                    }
                }

                var items = document.querySelectorAll('.Leadforms__block[data-id="' + quizId + '"]');

                for (var i = 0; i < items.length; i++) {
                    var item = items[i];
                    if(event.data.isNewTheme){
                        item.className = item.className + ' is_new';
                    }else{
                        item.className = item.className + ' is_old';
                    }

                }

                if(event.data.isNewTheme){
                    if (quizes[quizId]) {
                        quizes[quizId].childNodes[0].className = 'Leadforms__modal is_new';
                    }
                }else{
                    if (quizes[quizId]) {
                        quizes[quizId].childNodes[0].className = 'Leadforms__modal is_old'
                    }
                }
            }
        }

        var hideModal = function (quizId) {
            if (quizes.hasOwnProperty(quizId)) {
                quizes[quizId].className = 'Leadforms__bg';
                var body = document.body || document.getElementsByTagName('body')[0];
                body.style.overflow = '';
            }
            if (quizesBot.hasOwnProperty(quizId)) {
                quizesBot[quizId].className = 'Leadforms__bot';
            }
        }
        var bindOpenModal = function () {

            var items = document.querySelectorAll('a[href^="#popup:Leadforms"],a[href^="http://#popup:Leadforms"],a[href^="https://#popup:Leadforms"],a[href^="'+location.origin+'#popup:Leadforms"]');
            for (var i = 0; i < items.length; i++) {
                var item = items[i];
                var j = false;
                setColors(item);
                var t = item.getAttribute("data-fixed-side");
                 t && addIcon(item, t);
                var r = item.hash.indexOf("#popup:Leadforms_");
                // if(r !== -1){
                //     j = item.hash.slice(r + "#popup:Leadforms_".length);
                //     if (j) {
                //         createQuizContent(j);
                //     }
                // }
                item.onclick = (function(j){return function (e) {
                    e.preventDefault();
                    me.showModal(j);
                }})(j);
            }
        }

         var bindOpenBlock = function () {
            var items = document.querySelectorAll('.Leadforms__block');
            for (var i = 0; i < items.length; i++) {
                var item = items[i];
                if(item.getAttribute('data-id')){
                    var blockIframe = item.querySelector('iframe');
                    if (!blockIframe) {
                        blockIframe = document.createElement('iframe');
                        blockIframe.src = LEADFORMS_HOST + '/' + template + '/' + item.getAttribute('data-id') + createUrl() + '&withoutCloseHandler=true';
                        blockIframe.frameborder = "0";
                        item.appendChild(blockIframe);
                    } else {
                        blockIframe.src = LEADFORMS_HOST + '/' + template + '/' + item.getAttribute('data-id') + createUrl() + '&withoutCloseHandler=true';
                    }
                }
            }
        }

        var bindOpenBot = function () {
            var items = document.querySelectorAll('.Leadforms__bot');
            for (var i = 0; i < items.length; i++) {
                var item = items[i];
                if(item.getAttribute('data-id')){
                    var quizId = item.getAttribute('data-id');
                    var botIframe = document.createElement('iframe');
                    botIframe.src = LEADFORMS_HOST + '/' + template + '/' + quizId + createUrl() + '&dialog=true';
                    botIframe.frameborder = "0";
                    item.appendChild(botIframe);

                    var icon = document.createElement('div');
                    icon.className = 'icon';
                    var svg = '<svg class="icon-quiz" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 434.168 434.168" style="enable-background:new 0 0 434.168 434.168;" xml:space="preserve">\n    <g>\n      <path d="M332.318,230.196V34.967H40.93v364.235h134.038c9.616,0,17.483,7.867,17.483,17.483s-7.867,17.483-17.483,17.483H23.446c-9.616,0-17.483-7.867-17.483-17.483V17.483C5.963,7.867,13.831,0,23.446,0h326.354c9.616,0,17.483,7.867,17.483,17.483v212.713c0,9.616-7.867,17.483-17.483,17.483S332.318,239.812,332.318,230.196z M422.357,272.739c-7.285-6.411-18.357-5.828-24.768,1.457l-95.867,106.648l-48.079-46.331c-6.993-6.702-18.066-6.411-24.768,0.583s-6.411,18.066,0.583,24.768l61.191,58.86c3.205,3.205,7.576,4.954,12.238,4.954c0.291,0,0.291,0,0.583,0c4.662-0.291,9.324-2.331,12.238-5.828l107.814-120.052C430.224,290.222,429.641,279.15,422.357,272.739z M268.212,101.986H110.863c-9.616,0-17.483,7.867-17.483,17.483s7.867,17.483,17.483,17.483h157.349c9.616,0,17.483-7.867,17.483-17.483S277.828,101.986,268.212,101.986z M285.696,215.627c0-9.616-7.867-17.483-17.483-17.483H110.863c-9.616,0-17.483,7.867-17.483,17.483c0,9.616,7.867,17.483,17.483,17.483h157.349C277.828,233.11,285.696,225.243,285.696,215.627z M110.863,291.388c-9.616,0-17.483,7.867-17.483,17.483c0,9.616,7.867,17.483,17.483,17.483h46.622c9.616,0,17.483-7.867,17.483-17.483c0-9.616-7.867-17.483-17.483-17.483H110.863z"/>\n    </g>\n  </svg>';
                    icon.innerHTML = svg;
                    icon.onclick = function(j){
                        me.showBotModal(quizId);
                    };

                    item.appendChild(icon);
                    quizesBot[quizId] = item;
                }
            }
        }


        var bindOpenModalOnClick = function (item) {
            if(item.hash.indexOf("#popup:Leadforms") === -1){
                return false;
            }
            var j = false;

            var r = item.hash.indexOf("#popup:Leadforms_");
            if (r !== -1) {
                j = item.hash.slice(r + "#popup:Leadforms_".length);
                if (j) {
                    createQuizContent(j);
                }
            }
            me.showModal(j);
            return true;
        }

        this.init = function (data) {
            window.addEventListener("load", function(event) {
                for (var quizId in quizes) {
                    quizes[quizId].querySelector('iframe').src = LEADFORMS_HOST + '/' + template + '/' + quizId + createUrl();
                }
                bindOpenBlock()
            });
            defaultQuizId = data.id;
            if (data.template) {
                template = data.template;
            }
            createQuizContent(defaultQuizId);

            var css = ".Leadforms__bg{float:none;top:0;bottom:0;left:0;right:0;background:rgba(25,25,25,.89);visibility:hidden;position:fixed;opacity:0;z-index:-10000;overflow-x: hidden;overflow-y: auto;overflow-scrolling: touch;-webkit-overflow-scrolling: touch;display: flex;    display: -ms-flexbox;    display: -webkit-box;    justify-content: center;-ms-flex-pack: center;  -webkit-box-pack: center;   align-items: center;-ms-flex-align: center;    -webkit-box-align: center;}#Leadforms__close{position:absolute;right:-40px;top:-40px;height:45px;width:45px;cursor:pointer;background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAABDklEQVRIS+1VSw6DIBAFNG3i1gu5dU24j/chcxov0/RDG4y0gMwMtnFXdxrmvTcz76EUBz/yYHzxJ2AnvBmR1voZqgBACSHe7xhaVpNgkgQeEADIPWmtnRCfXebnWQKKJFYedS2NMY219uG/FdVhhQHEAzjn7vnISt1i7cu19QQj7IQTEBdR8y2RhIUndUqpNowk74oNWkltDMKZgCXwYBgJB44uOWvTj8o7YiOmJidsBxUjIsO4K0RIkh0ANFjKUQLEiovan2w6TZOa53lJIeaWcRzPXdddvgoapTwGrBFSdFFOQFmx1Mmuy67G58MwtH3f3+LLjr0qjDEna+119T77P6DOsTlgf1nMgcMJXhBrhBl0VE+iAAAAAElFTkSuQmCC) no-repeat 100% 0;background-size:70%;background-position:center;opacity:.5;border:none;z-index:100020;box-sizing:border-box}#Leadforms__close:hover{opacity:.9}@media (max-width:1023px){#Leadforms__close{right:0;top:0}}.Leadforms__body-modal_open{overflow:hidden!important;position:fixed!important;width:100%}.Leadforms__button{display:inline-block;font-weight:400;text-align:center;vertical-align:middle;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;transition:all .2s ease-out;color:var(--Leadforms-button-text-color,#fff)!important;border:1px solid var(--Leadforms-button-color,#d34085);background-color:var(--Leadforms-button-color,#d34085);padding:18px 21px;font-size:22px;line-height:1;cursor:pointer;text-decoration:none!important;overflow:hidden;position:relative}.Leadforms__button:focus,.Leadforms__button:hover{color:var(--Leadforms-button-text-color,#fff)!important;-webkit-filter:brightness(105%);filter:brightness(105%);text-decoration:none!important}.Leadforms__button_shadow{box-shadow:1.7px 5.8px 21px 0 var(--Leadforms-button-alpha-color,var(--Leadforms-button-color))}.Leadforms__button_blicked:after{content:\"\";position:absolute;top:-50%;bottom:-50%;background:linear-gradient(90deg,hsla(0,0%,100%,.1),hsla(0,0%,100%,.6) 100%);width:45px;-webkit-transform:skewX(-22deg);transform:skewX(-22deg);left:-65%;-webkit-animation-name:blick;animation-name:blick;-webkit-animation-duration:3s;animation-duration:3s;-webkit-animation-iteration-count:infinite;animation-iteration-count:infinite}@-webkit-keyframes blick{60%{left:100%}to{left:130%}}@keyframes blick{60%{left:100%}to{left:130%}}.Leadforms__button_rounded{border-radius:50px}.Leadforms__button_fixed{display:inline-flex;transition:none;padding:7px 20px 7px 7px;line-height:1.5;box-sizing:content-box;white-space:nowrap}@media (max-width:768px){.Leadforms__button_fixed{display:block;-webkit-transform:none!important;transform:none!important;width:50px;padding:7px 7px 7px 8px!important;height:50px;border-radius:50px!important;bottom:20px;top:auto!important}.Leadforms__button_fixed-left{left:15px!important}.Leadforms__button_fixed-right{right:15px!important;left:auto!important}.Leadforms__button_fixed .Leadforms__text,.Leadforms__button_fixed .script__buttonText{display:none}}.Leadforms__button_fixed.Leadforms__button_rounded{border-radius:0 0 10px 10px}.Leadforms__button_fixed.Leadforms__button_shadow{box-shadow:1.7px 5.8px 21px 0 var(--Leadforms-button-alpha-color,var(--Leadforms-button-color))}.Leadforms__button_fixed-left{position:fixed;left:0;-webkit-transform:rotate(-90deg) translate(-40%,0);transform:rotate(-90deg) translate(-40%,0);-webkit-transform-origin:calc(0% - 1px) 0;transform-origin:calc(0% - 1px) 0;top:50%;z-index:99999}.Leadforms__button_fixed-left.Leadforms__button_rounded{border-radius:0 0 10px 10px}.Leadforms__button_fixed-right{position:fixed;left:100%;-webkit-transform:rotate(-270deg) translate(-40%,0);transform:rotate(-270deg) translate(-40%,0);-webkit-transform-origin:calc(0% - 1px) 0;transform-origin:calc(0% - 1px) 0;padding:1px 31px 3px 21px;top:50%;z-index:99999}.Leadforms__button_fixed-right.Leadforms__button_rounded{border-radius:0 0 10px 10px}.Leadforms__button_fixed .icon-quiz{height:19px;padding:7px;border-radius:5px;background:var(--color-text,#fff);box-sizing:content-box}.Leadforms__button_fixed .icon-quiz path{fill:var(--color-text,var(--Leadforms-button-text-color,#d34085))}.Leadforms__button_fixed svg.icon-quiz{background-color:var(--Leadforms-button-color)}.Leadforms__button_fixed .icon-quiz.is-left{-webkit-transform:rotate(90deg);transform:rotate(90deg);margin:2px 10px -9px -27px}.Leadforms__button_fixed .icon-quiz.is-right{-webkit-transform:rotate(-90deg);transform:rotate(-90deg);margin:2px -27px -9px 9px}@media (max-width:768px){.Leadforms__button_fixed .icon-quiz{height:25px;width:25px;-webkit-transform:rotate(0)!important;transform:rotate(0)!important;margin:8px 9px 5px 8px!important}.Leadforms__button_fixed .icon-quiz.is-left{padding:8px 7px 8px 10px!important}}.Leadforms__button_red{background-color:#f86c6b;border-color:#f86c6b}.Leadforms__button_yellow{background-color:#f8cb00;border-color:#f8cb00;color:#000}.Leadforms__button_yellow:focus,.Leadforms__button_yellow:hover{color:#000}.Leadforms__button_blue{background-color:#20a8d8;border-color:#20a8d8}.Leadforms__button_green{background-color:#4dbd74;border-color:#4dbd74}.Leadforms__container{width:100%;text-align:center}.Leadforms__frame{display:block;visibility:visible;width:100%;max-width:100vw;height:100%;background:#fff;transition:height .2s ease-in}.Leadforms__modal{float:none;visibility:hidden;z-index:100010;position:relative;max-width:1200px;width:80%;transition:margin .2s ease-in}" +
                "@media (max-width:1023px){.Leadforms__modal.is_old, .Leadforms__modal.is_new{top:0;max-width:100vw;left:0;right:0;bottom:0;margin:0;position:absolute;width:100%}}@media (min-width:1200px) and (max-width:1439px){.Leadforms__frame{height:590px}}@media (min-width:1024px) and (max-width:1199px){.Leadforms__frame{height:560px}}@media (min-width:1200px) and (max-width:1439px){.Leadforms__modal{width:75%}}@media (min-width:1440px){.Leadforms__frame{height:650px}}.Leadforms__bg_open{visibility:visible;z-index:9147483647;opacity:1}.Leadforms__bg_open .Leadforms__modal{visibility:visible;}";
            css += '.Leadforms__modal #Leadforms__close {display: none;} .Leadforms__modal.is_old #Leadforms__close {display: block;}' +
                '.Leadforms__modal.is_new{    max-width: unset!important;width: unset !important;}' +
                '.Leadforms__modal.is_new .Leadforms__frame{border-radius: 6px; height: 640px;    width: 1248px;}' +
                '@media (max-width: 1260px){.Leadforms__modal.is_new .Leadforms__frame{height: 560px;    width: 1092px;}}' +
                '@media (max-width: 1100px){.Leadforms__modal.is_new .Leadforms__frame{height: 400px;    width: 780px;}}' +
                '@media (min-width: 768px){.Leadforms__modal.is_new {position: relative !important;}}'+
                '@media (max-width: 767px){.Leadforms__modal.is_new .Leadforms__frame{border-radius: unset; height: 100%;    width: 100%;}}';
            css += ".Leadforms__modal .Leadforms__frame{display:none;} .Leadforms__modal.is_new .Leadforms__frame, .Leadforms__modal.is_old .Leadforms__frame{display:block; animation-name: delayShowEffect;animation-duration: 1s;}";
            css += ".Leadforms__modal.is_new .loading-icon, .Leadforms__modal.is_old .loading-icon{display:none}";

            css += ".loading-icon:after {-webkit-animation: spinAround 0.5s infinite linear;animation: spinAround 0.5s infinite linear;border: 2px solid #dbdbdb; border-radius: 290486px;border-right-color: transparent; border-top-color: transparent;content: \"\";display: block; height: 1em;position: relative;width: 1em;position: absolute;top: 0;left: calc(50% - 2.5em);width: 5em;height: 5em; border-width: 0.25em; } @-webkit-keyframes spinAround {0% {-webkit-transform: rotate(0deg);transform: rotate(0deg);}to {-webkit-transform: rotate(359deg);transform: rotate(359deg); }}@keyframes spinAround {0% {-webkit-transform: rotate(0deg);transform: rotate(0deg);}to {-webkit-transform: rotate(359deg);transform: rotate(359deg);}}";

            //для вставки в тело сайта
            css +=  ".Leadforms__block, .Leadforms__block iframe{border: none; margin: auto;max-width: 1200px;height: 427px;width: 100%;}" +
                "@media (min-width: 1440px){.Leadforms__block, .Leadforms__block iframe{height: 650px;}}" +
                "@media (max-width: 1439px) and (min-width: 1200px){.Leadforms__block, .Leadforms__block iframe{height: 590px;}}" +
                "@media (max-width: 1199px) and (min-width: 1024px){.Leadforms__block, .Leadforms__block iframe{height: 560px;}}" +
                "@media (max-width: 818px){.Leadforms__block, .Leadforms__block iframe{height: 563px;}}" +

                ".Leadforms__block.is_old iframe{border: 1px solid #e7e7e7;}";

            css += ".Leadforms__block.is_new, .Leadforms__block.is_new iframe{height: 640px !important;max-width: 1248px !important;  width: 1248px !important; border: none !important; border-radius: 6px;}" +
                "@media (max-width: 1260px){.Leadforms__block.is_new, .Leadforms__block.is_new iframe{height: 560px !important;    width: 1092px !important;}}" +
                "@media (max-width: 1100px){.Leadforms__block.is_new, .Leadforms__block.is_new iframe{height: 400px !important;    width: 780px !important;}}" +
                "@media (max-width: 779px){.Leadforms__block.is_new, .Leadforms__block.is_new iframe{height: 563px !important;    width: 100% !important;}}" +
                "@keyframes delayShowEffect { 0% {opacity: 0;}100% { opacity: 1;}}@-webkit-keyframes delayShowEffect {0% { opacity: 0;}100% {opacity: 1;}}";


            css +=  ".Leadforms__bot{position: fixed;bottom: 5px;right: 5px;}" +
                ".Leadforms__bot.open{z-index: 999999;height: 550px;width: 375px;border: none;border-radius: 6px;box-shadow: 0px 10px 42px rgba(0, 0, 0, 0.12);}" +
                ".Leadforms__bot.open iframe{border: none;height: 100%;width: 100%;border-radius: 6px;display:block;}" +
                ".Leadforms__bot .icon{    margin-right: 15px;    margin-bottom: 15px;width:60px;height:60px;box-shadow: 0 19px 38px 0 rgba(34,36,43,.3);cursor:pointer;display: flex;justify-content: center;align-items: center;border-radius: 50%;background:#56c1e6;}.Leadforms__bot .icon svg{height: 25px;width: 25px;fill: white;}" +
                ".Leadforms__bot.open .icon{display:none;}" +
                ".Leadforms__bot iframe{display:none;}" +
            "@media (max-width: 767px){.Leadforms__bot.open{height: 100%;width: 100%;}.Leadforms__bot.open iframe{border-radius: none;}}";

            var head = document.head || document.getElementsByTagName('head')[0],
                style = document.createElement('style');
            style.type = 'text/css';
            if (style.styleSheet) {
                style.styleSheet.cssText = css;
            } else {
                style.appendChild(document.createTextNode(css));
            }
            head.appendChild(style);
            bindOpenModal();
            bindOpenBlock();
            bindOpenBot();
            
            document.documentElement.addEventListener('click', function (e) {
                if (e.target.getAttribute("href")) {
                    if (bindOpenModalOnClick(e.target)) {
                        e.stopPropagation();
                        e.preventDefault();
                    }
                }
                if (e.target.closest("a") && e.target.closest("a").getAttribute("href")) {
                    if (bindOpenModalOnClick(e.target.closest("a"))) {
                        e.stopPropagation();
                        e.preventDefault();
                    }
                }
            }, true);

            if (data.autoOpen !== false && data.autoOpen !== undefined && !getCookie('autoOpenLeadforms')) {
                setTimeout(
                    function (id) {
                        if (!quizesBot[id]) {
                            me.showModal(id);
                        } else {
                            if (window.innerWidth > 767) {
                                me.showBotModal(id);
                            }
                        }

                        setCookie('autoOpenLeadforms', '1', {expires: new Date().getTime() + 60 * 1000 * 60 * 2});
                    }, data.autoOpen * 1000, defaultQuizId
                );
            }
        }

        this.showModal = function (id) {
            var quizId = ((id) ? id : defaultQuizId);
            if (!quizes[quizId]) {
                createQuizContent(quizId);
            }
            if (stack[quizId]) {
                for (var i = 0; i < stack[quizId].length; i++) {
                    stack[quizId][i]();
                }
                stack[quizId] = [];
            }
            quizes[quizId].className = 'Leadforms__bg Leadforms__bg_open';
            var body = document.html || document.getElementsByTagName('body')[0];
            body.style.overflow = 'hidden';
        }

        this.showBotModal = function (quizId) {
            var item = quizesBot[quizId];
            item.className = 'Leadforms__bot open';
        }

        var createQuizContent = function (quizId) {
            if (quizes[quizId]) {
                return;
            }
            var body = document.body || document.getElementsByTagName('body')[0];
            modal = document.createElement('div');
            modal.className = 'Leadforms__bg';
            modal.innerHTML = '<div class="Leadforms__modal"><div class="loading-icon"></div><iframe class="Leadforms__frame" src="' + LEADFORMS_HOST + '/' + template + '/' + quizId + createUrl() + '" scrolling="auto" frameborder="0"></iframe><button id="Leadforms__close">&nbsp;</button></div>';
            body.appendChild(modal);
            quizes[quizId] = modal;
            modal.onclick = function () {
                hideModal(quizId)
            };
        }

        function setColors(e) {
            var items = ["data-color", "data-text-color", "data-alpha-color"];
            for (var i = 0; i < items.length; i++) {
                var t = items[i];
                try {
                    var n = t.split("-").slice(1).join("-");
                    e.style.setProperty("--Leadforms-button-" + n, e.getAttribute(t))
                } catch (e) {
                    console.error(e)
                }
            }
        }

        function addIcon(e, t) {
            var svg = '<svg class="icon-quiz" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 434.168 434.168" style="enable-background:new 0 0 434.168 434.168;" xml:space="preserve">\n    <g>\n      <path d="M332.318,230.196V34.967H40.93v364.235h134.038c9.616,0,17.483,7.867,17.483,17.483s-7.867,17.483-17.483,17.483H23.446c-9.616,0-17.483-7.867-17.483-17.483V17.483C5.963,7.867,13.831,0,23.446,0h326.354c9.616,0,17.483,7.867,17.483,17.483v212.713c0,9.616-7.867,17.483-17.483,17.483S332.318,239.812,332.318,230.196z M422.357,272.739c-7.285-6.411-18.357-5.828-24.768,1.457l-95.867,106.648l-48.079-46.331c-6.993-6.702-18.066-6.411-24.768,0.583s-6.411,18.066,0.583,24.768l61.191,58.86c3.205,3.205,7.576,4.954,12.238,4.954c0.291,0,0.291,0,0.583,0c4.662-0.291,9.324-2.331,12.238-5.828l107.814-120.052C430.224,290.222,429.641,279.15,422.357,272.739z M268.212,101.986H110.863c-9.616,0-17.483,7.867-17.483,17.483s7.867,17.483,17.483,17.483h157.349c9.616,0,17.483-7.867,17.483-17.483S277.828,101.986,268.212,101.986z M285.696,215.627c0-9.616-7.867-17.483-17.483-17.483H110.863c-9.616,0-17.483,7.867-17.483,17.483c0,9.616,7.867,17.483,17.483,17.483h157.349C277.828,233.11,285.696,225.243,285.696,215.627z M110.863,291.388c-9.616,0-17.483,7.867-17.483,17.483c0,9.616,7.867,17.483,17.483,17.483h46.622c9.616,0,17.483-7.867,17.483-17.483c0-9.616-7.867-17.483-17.483-17.483H110.863z"/>\n    </g>\n  </svg>';


            var n = document.createElement("span");
            n.classList.add("Leadforms__text");
            var i = e.firstChild.textContent;
            n.innerHTML = i;
            var o = document.createElement("span");
            o.innerHTML = svg, e.innerHTML = "", e.appendChild(n);
            var r = e.firstChild;
            "right" === t && (r = r.nextSubling), e.insertBefore(o, r);
        }

        function setCookie(name, value, options) {
            options = options || {};

            var expires = options.expires;

            if (typeof expires == "number" && expires) {
                var d = new Date();
                d.setTime(d.getTime() + expires * 1000);
                expires = options.expires = d;
            }
            if (expires && expires.toUTCString) {
                options.expires = expires.toUTCString();
            }

            value = encodeURIComponent(value);

            var updatedCookie = name + "=" + value;

            for (var propName in options) {
                updatedCookie += "; " + propName;
                var propValue = options[propName];
                if (propValue !== true) {
                    updatedCookie += "=" + propValue;
                }
            }
            document.cookie = updatedCookie;
        }

        var createUrl = function () {
            return '?cookies=' + encodeURIComponent(document.cookie) + '&href=' + encodeURIComponent(window.location.href) + '&ref=' + encodeURIComponent(document.referrer)
        }
    }

})()


