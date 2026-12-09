(function($){
  // Search
  var $searchWrap = $('#search-form-wrap'),
    isSearchAnim = false,
    searchAnimDuration = 200;

  var startSearchAnim = function(){
    isSearchAnim = true;
  };

  var stopSearchAnim = function(callback){
    setTimeout(function(){
      isSearchAnim = false;
      callback && callback();
    }, searchAnimDuration);
  };

  $('.nav-search-btn').on('click', function(){
    if (isSearchAnim) return;

    startSearchAnim();
    $searchWrap.addClass('on');
    stopSearchAnim(function(){
      $('.search-form-input').focus();
    });
  });

  $('.search-form-input').on('blur', function(){
    startSearchAnim();
    $searchWrap.removeClass('on');
    stopSearchAnim();
  });

  // Share
  $('body').on('click', function(){
    $('.article-share-box.on').removeClass('on');
  }).on('click', '.article-share-link', function(e){
    e.stopPropagation();

    var $this = $(this),
      url = $this.attr('data-url'),
      encodedUrl = encodeURIComponent(url),
      id = 'article-share-box-' + $this.attr('data-id'),
      title = $this.attr('data-title'),
      offset = $this.offset();

    if ($('#' + id).length){
      var box = $('#' + id);

      if (box.hasClass('on')){
        box.removeClass('on');
        return;
      }
    } else {
      var html = [
        '<div id="' + id + '" class="article-share-box">',
          '<input class="article-share-input" value="' + url + '">',
          '<div class="article-share-links">',
            '<a href="https://twitter.com/intent/tweet?text=' + encodeURIComponent(title) + '&url=' + encodedUrl + '" class="article-share-twitter" target="_blank" title="Twitter"><span class="fa fa-twitter"></span></a>',
            '<a href="https://www.facebook.com/sharer.php?u=' + encodedUrl + '" class="article-share-facebook" target="_blank" title="Facebook"><span class="fa fa-facebook"></span></a>',
            '<a href="http://pinterest.com/pin/create/button/?url=' + encodedUrl + '" class="article-share-pinterest" target="_blank" title="Pinterest"><span class="fa fa-pinterest"></span></a>',
            '<a href="https://www.linkedin.com/shareArticle?mini=true&url=' + encodedUrl + '" class="article-share-linkedin" target="_blank" title="LinkedIn"><span class="fa fa-linkedin"></span></a>',
          '</div>',
        '</div>'
      ].join('');

      var box = $(html);

      $('body').append(box);
    }

    $('.article-share-box.on').hide();

    box.css({
      top: offset.top + 25,
      left: offset.left
    }).addClass('on');
  }).on('click', '.article-share-box', function(e){
    e.stopPropagation();
  }).on('click', '.article-share-box-input', function(){
    $(this).select();
  }).on('click', '.article-share-box-link', function(e){
    e.preventDefault();
    e.stopPropagation();

    window.open(this.href, 'article-share-box-window-' + Date.now(), 'width=500,height=450');
  });

  // Caption
  $('.article-entry').each(function(i){
    $(this).find('img').each(function(){
      if ($(this).parent().hasClass('fancybox') || $(this).parent().is('a')) return;

      var alt = this.alt;

      if (alt) $(this).after('<span class="caption">' + alt + '</span>');

      $(this).wrap('<a href="' + this.src + '" data-fancybox=\"gallery\" data-caption="' + alt + '"></a>')
    });

    $(this).find('.fancybox').each(function(){
      $(this).attr('rel', 'article' + i);
    });
  });

  if ($.fancybox){
    $('.fancybox').fancybox();
  }

  // Mobile nav
  var $container = $('#container'),
    isMobileNavAnim = false,
    mobileNavAnimDuration = 200;

  var startMobileNavAnim = function(){
    isMobileNavAnim = true;
  };

  var stopMobileNavAnim = function(){
    setTimeout(function(){
      isMobileNavAnim = false;
    }, mobileNavAnimDuration);
  }

  $('#main-nav-toggle').on('click', function(){
    if (isMobileNavAnim) return;

    startMobileNavAnim();
    $container.toggleClass('mobile-nav-on');
    stopMobileNavAnim();
  });

  $('#wrap').on('click', function(){
    if (isMobileNavAnim || !$container.hasClass('mobile-nav-on')) return;

    $container.removeClass('mobile-nav-on');
  });
})(jQuery);

  // Local search
  (function () {
    var input = document.getElementById('site-search-input');
    var box = document.getElementById('search-results');
    var index = [];
    var loaded = false;
    var timer = null;

    function escapeHtml(value) {
      return String(value).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    }

    function loadIndex() {
      if (loaded) return Promise.resolve(index);
      loaded = true;
      return fetch('/search-index.json')
        .then(function (response) { return response.json(); })
        .then(function (data) { index = data || []; return index; })
        .catch(function () { index = []; return index; });
    }

    function render(query) {
      if (!box) return;
      var q = query.trim().toLowerCase();
      if (!q) {
        box.innerHTML = '';
        box.classList.remove('show');
        return;
      }
      var matches = index.filter(function (item) {
        return (item.title + ' ' + item.excerpt + ' ' + (item.tags || '').join(' ')).toLowerCase().indexOf(q) !== -1;
      }).slice(0, 8);
      if (!matches.length) {
        box.innerHTML = '<div class="search-empty">没有找到相关内容</div>';
        box.classList.add('show');
        return;
      }
      box.innerHTML = matches.map(function (item) {
        return '<a class="search-result-item" href="' + escapeHtml(item.url) + '">' +
          '<strong>' + escapeHtml(item.title) + '</strong>' +
          '<span>' + escapeHtml(item.excerpt) + '</span>' +
          '</a>';
      }).join('');
      box.classList.add('show');
    }

    if (input && box) {
      input.addEventListener('focus', loadIndex);
      input.addEventListener('input', function () {
        clearTimeout(timer);
        timer = setTimeout(function () {
          loadIndex().then(function () { render(input.value); });
        }, 120);
      });
      document.addEventListener('click', function (event) {
        if (!event.target.closest('#search-form-wrap')) box.classList.remove('show');
      });
    }
  })();

  // Motto register
  (function () {
    var el = document.getElementById('motto-text');
    if (!el) return;
    var mottos = [
      '先让代码跑起来，再让它跑得漂亮。',
      '把复杂的问题拆成一个个可调试的小函数。',
      'BUG 只是还没被理解的逻辑。',
      '每一次编译通过，都是对耐心的最好回报。',
      '时钟会停，但好奇心不会。'
    ];
    var i = 0;
    window.setInterval(function () {
      i = (i + 1) % mottos.length;
      el.style.opacity = '0';
      window.setTimeout(function () {
        el.textContent = mottos[i];
        el.style.opacity = '1';
      }, 250);
    }, 6000);
  })();

