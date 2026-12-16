/* 카드라운지 공통 스크립트 */
/* 읽기 진행 바: 페이지를 스크롤한 비율만큼 lng-progress__bar를 채움 */
(function () {
    var bar = document.querySelector('.lng-progress__bar');
    if (!bar) {
        return;
    }

    var ticking = false;
    function update() {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        var ratio = max > 0 ? Math.min(window.pageYOffset / max, 1) : 0;
        bar.style.transform = 'scaleX(' + ratio + ')';
        ticking = false;
    }

    window.addEventListener('scroll', function () {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(update);
        }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
})();

/* 아티클 목차: 읽고 있는 단원을 오른쪽 목차(lng-rail)와 현재 단원 상자(lng-chapter)에 표시 */
(function () {
    var links = document.querySelectorAll('.lng-rail__link');
    if (!links.length) {
        return;
    }

    var chapter = document.querySelector('.lng-chapter');
    var sections = [];
    for (var i = 0; i < links.length; i++) {
        var href = links[i].getAttribute('href');
        var target = document.getElementById(href.slice(1));
        // 번호는 현재 단원 상자 목록에 적힌 값을 따름(번호 없는 하위 항목은 빈 값)
        var listNum = chapter && chapter.querySelector('.lng-chapter__link[href="' + href + '"] .lng-chapter__num');
        if (target) {
            sections.push({ link: links[i], el: target, num: listNum ? listNum.textContent : ('0' + (i + 1)).slice(-2), text: links[i].textContent });
        }
    }

    var chapterNum = chapter && chapter.querySelector('.lng-chapter__summary .lng-chapter__num');
    var chapterText = chapter && chapter.querySelector('.lng-chapter__text');
    var current = null;

    function update() {
        var line = window.innerHeight * 0.3;
        var active = sections[0];
        for (var j = 0; j < sections.length; j++) {
            if (sections[j].el.getBoundingClientRect().top <= line) {
                active = sections[j];
            }
        }
        if (active === current) {
            return;
        }
        if (current) {
            current.link.classList.remove('on');
            current.link.removeAttribute('aria-current');
        }
        active.link.classList.add('on');
        active.link.setAttribute('aria-current', 'location');
        if (chapterNum) {
            chapterNum.textContent = active.num;
            chapterText.textContent = active.text;
        }
        current = active;
    }

    var ticking = false;
    window.addEventListener('scroll', function () {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(function () {
                update();
                ticking = false;
            });
        }
    }, { passive: true });
    window.addEventListener('resize', update);

    if (chapter) {
        chapter.addEventListener('click', function (e) {
            if (e.target.closest('.lng-chapter__link')) {
                chapter.open = false;
            }
        });
    }

    update();
})();
