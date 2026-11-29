/* =========================================================
   공통 스크립트 (js/script.js)
   작성자: 송다정 (2606005)
   ========================================================= */

// 이미지 파일이 아직 없을 때 레이아웃 깨짐을 방지하는 SVG 대체 이미지 생성 함수
function createPlaceholderSvg(labelText) {
  const safeText = labelText || '이미지를 준비 중입니다';
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">
      <rect width="600" height="450" fill="#e2e8f0"/>
      <rect x="24" y="24" width="552" height="402" rx="16" fill="#f8fafc" stroke="#94a3b8" stroke-dasharray="8 6" stroke-width="2"/>
      <text x="300" y="210" font-family="sans-serif" font-size="22" font-weight="bold" fill="#004098" text-anchor="middle">
        ${safeText}
      </text>
      <text x="300" y="248" font-family="sans-serif" font-size="15" fill="#475569" text-anchor="middle">
        images 폴더에 해당 파일명으로 사진을 넣으면 자동 표시됩니다
      </text>
    </svg>
  `;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

// [이벤트 1] DOMContentLoaded: 페이지 로드 시 공통 초기화 실행
document.addEventListener('DOMContentLoaded', function () {
  // 1. 현재 페이지에 맞는 네비게이션 메뉴 활성화 표시
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-list a:not(.external-link)');
  navLinks.forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentFile) {
      link.classList.add('active');
    }
  });

  // 2. 모든 img 태그에 로드 실패(파일 미등록) 대비 대체 이미지 이벤트 연결
  const allImages = document.querySelectorAll('img');
  allImages.forEach(function (img) {
    img.addEventListener('error', function () {
      if (!img.dataset.fallbackApplied) {
        img.dataset.fallbackApplied = 'true';
        img.src = createPlaceholderSvg(img.dataset.label || img.alt);
      }
    });
    if (img.complete && img.naturalWidth === 0) {
      img.dataset.fallbackApplied = 'true';
      img.src = createPlaceholderSvg(img.dataset.label || img.alt);
    }
  });

  // 3. 모바일 햄버거 메뉴 토글 (click 이벤트)
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function () {
      navMenu.classList.toggle('open');
    });
  }

  // 4. [index.html] 오늘의 한마디 변경 버튼 (click 이벤트)
  const quoteBtn = document.getElementById('quoteBtn');
  const dailyQuote = document.getElementById('dailyQuote');
  if (quoteBtn && dailyQuote) {
    const quotes = [
      '현장의 감각과 소프트웨어 기술로 문제를 해결하는 개발자를 꿈꿉니다.',
      '평일에는 설비 오퍼레이터로, 토요일에는 AI소프트웨어학과 학우로 성장 중입니다.',
      '좋은 책 한 권과 야구 경기 한 편이 일주일의 에너지를 채워줍니다.',
      '꾸준한 기록과 작은 실행이 결국 가장 단단한 실력이 된다고 믿습니다.'
    ];
    let quoteIndex = 0;
    quoteBtn.addEventListener('click', function () {
      quoteIndex = (quoteIndex + 1) % quotes.length;
      dailyQuote.textContent = quotes[quoteIndex];
    });
  }

  // 5. [gallery.html] 카테고리 필터 및 확대 모달 (click & keydown 이벤트)
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const imageModal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  if (filterButtons.length > 0 && galleryItems.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterButtons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        const category = btn.dataset.category;

        galleryItems.forEach(function (item) {
          if (category === 'all' || item.dataset.category === category) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });

    galleryItems.forEach(function (item) {
      item.addEventListener('click', function () {
        if (!imageModal) return;
        const imgEl = item.querySelector('img');
        const titleEl = item.querySelector('h3');
        const descEl = item.querySelector('p');

        modalImg.src = imgEl.src;
        modalImg.alt = imgEl.alt;
        modalTitle.textContent = titleEl ? titleEl.textContent : '';
        modalDesc.textContent = descEl ? descEl.textContent : '';
        imageModal.classList.add('open');
      });
    });
  }

  if (imageModal && modalCloseBtn) {
    modalCloseBtn.addEventListener('click', function () {
      imageModal.classList.remove('open');
    });
    imageModal.addEventListener('click', function (e) {
      if (e.target === imageModal) {
        imageModal.classList.remove('open');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && imageModal.classList.contains('open')) {
        imageModal.classList.remove('open');
      }
    });
  }

  // 6. [interests.html & major.html] 카드 마우스 오버/아웃 하이라이트 (mouseover / mouseout 이벤트)
  const interactiveCards = document.querySelectorAll('.interactive-card');
  interactiveCards.forEach(function (card) {
    card.addEventListener('mouseover', function () {
      card.classList.add('highlight');
    });
    card.addEventListener('mouseout', function () {
      card.classList.remove('highlight');
    });
  });

  // 7. [timetable.html] 시간표 행 마우스 오버 시 과목 상세 설명 표시 (mouseover / mouseout 이벤트)
  const subjectRows = document.querySelectorAll('.subject-row');
  const classDetailBox = document.getElementById('classDetailBox');
  if (subjectRows.length > 0 && classDetailBox) {
    const defaultGuide = classDetailBox.innerHTML;
    subjectRows.forEach(function (row) {
      row.addEventListener('mouseover', function () {
        const subject = row.dataset.subject;
        const info = row.dataset.info;
        classDetailBox.innerHTML = '<strong>[' + subject + ']</strong> ' + info;
      });
      row.addEventListener('mouseout', function () {
        classDetailBox.innerHTML = defaultGuide;
      });
    });
  }

  // 8. [signup.html] 회원가입 폼 실시간 입력 검사 및 제출 처리 (input, change, submit 이벤트)
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    const userPw = document.getElementById('userPw');
    const userPwConfirm = document.getElementById('userPwConfirm');
    const pwMatchMsg = document.getElementById('pwMatchMsg');
    const joinPath = document.getElementById('joinPath');
    const pathMsg = document.getElementById('pathMsg');
    const signupResult = document.getElementById('signupResult');

    function checkPasswordMatch() {
      if (!userPwConfirm.value) {
        pwMatchMsg.textContent = '비밀번호를 한 번 더 입력해 주세요.';
        pwMatchMsg.className = 'helper-text';
        return false;
      }
      if (userPw.value === userPwConfirm.value) {
        pwMatchMsg.textContent = '비밀번호가 일치합니다.';
        pwMatchMsg.className = 'helper-text ok';
        return true;
      } else {
        pwMatchMsg.textContent = '비밀번호가 일치하지 않습니다.';
        pwMatchMsg.className = 'helper-text err';
        return false;
      }
    }

    userPw.addEventListener('input', checkPasswordMatch);
    userPwConfirm.addEventListener('input', checkPasswordMatch);

    joinPath.addEventListener('change', function () {
      const selected = joinPath.value;
      if (selected === '한성대학교 수업/과제') {
        pathMsg.textContent = '한성대학교 AI소프트웨어학과 학우님, 방문해 주셔서 감사합니다!';
      } else if (selected === '직장/동료 추천') {
        pathMsg.textContent = '반갑습니다! 현장과 개발 이야기를 함께 나누어요.';
      } else if (selected === 'GitHub 포트폴리오') {
        pathMsg.textContent = 'GitHub Pages 프로젝트를 확인해 주셔서 감사합니다.';
      } else {
        pathMsg.textContent = '방문해 주셔서 진심으로 환영합니다.';
      }
    });

    signupForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const userName = document.getElementById('userName').value.trim();
      const userId = document.getElementById('userId').value.trim();
      const userEmail = document.getElementById('userEmail').value.trim();
      const userBirth = document.getElementById('userBirth').value;
      const memberType = document.querySelector('input[name="memberType"]:checked').value;
      const checkedInterests = Array.from(document.querySelectorAll('input[name="userInterest"]:checked'))
        .map(function (el) { return el.value; });
      const userBio = document.getElementById('userBio').value.trim();

      if (userPw.value.length < 6) {
        alert('비밀번호는 최소 6자 이상으로 설정해 주세요.');
        userPw.focus();
        return;
      }

      if (!checkPasswordMatch()) {
        alert('비밀번호와 비밀번호 확인이 일치하지 않습니다.');
        userPwConfirm.focus();
        return;
      }

      if (checkedInterests.length === 0) {
        alert('관심 분야를 최소 1개 이상 선택해 주세요.');
        return;
      }

      signupResult.style.display = 'block';
      signupResult.innerHTML =
        '<h3>회원가입 입력 검증 완료</h3>' +
        '<p><strong>이름:</strong> ' + userName + ' (' + memberType + ')</p>' +
        '<p><strong>아이디 / 이메일:</strong> ' + userId + ' / ' + userEmail + '</p>' +
        '<p><strong>생년월일:</strong> ' + userBirth + '</p>' +
        '<p><strong>선택한 관심사:</strong> ' + checkedInterests.join(', ') + '</p>' +
        '<p><strong>방문 경로:</strong> ' + joinPath.value + '</p>' +
        '<p><strong>가입 인사:</strong> ' + (userBio || '(작성된 인사말 없음)') + '</p>';
    });
  }

  // 9. [visitor.html] 자유 메뉴(추천 책 & 평점 + 한줄 방명록 게시판) 기능
  const visitorForm = document.getElementById('visitorForm');
  const postContent = document.getElementById('postContent');
  const charCount = document.getElementById('charCount');
  const guestbookList = document.getElementById('guestbookList');
  const bookFieldsWrap = document.getElementById('bookFieldsWrap');
  const bookTitleInput = document.getElementById('bookTitle');
  const bookRatingInput = document.getElementById('bookRating');
  const ratingStarsDisplay = document.getElementById('ratingStarsDisplay');
  const postTypeRadios = document.querySelectorAll('input[name="postType"]');

  if (visitorForm && postContent && charCount && guestbookList) {
    const STORAGE_KEY = 'songdajeong_visitor_posts_v2';

    // 숫자를 별점 문자열(예: ★★★★★ (5점))로 변환하는 함수
    function formatStars(score) {
      const num = Number(score) || 5;
      return '★'.repeat(num) + '☆'.repeat(5 - num) + ' (' + num + '점)';
    }

    // 기본 샘플 게시글 데이터
    const defaultPosts = [
      {
        id: 'sample-1',
        name: '북클럽 메이트',
        type: '책 추천',
        bookTitle: '데미안 - 헤르만 헤세',
        rating: 5,
        title: '인생의 전환점마다 다시 읽게 되는 고전',
        category: '세계문학',
        content: '새는 알에서 나오려고 투쟁한다. 북클럽에서 같이 이야기 나눴던 구절이 오래 남네요!',
        date: '2026-11-20',
        isSample: true
      },
      {
        id: 'sample-2',
        name: '주말반 동기',
        type: '한줄 방명록',
        bookTitle: '',
        rating: 0,
        title: '토요일 통학 파이팅!',
        category: '응원 메시지',
        content: '평일 근무에 토요일 서울 통학까지 정말 대단해요. 기말과제도 끝까지 화이팅입니다!',
        date: '2026-11-22',
        isSample: true
      }
    ];

    function loadSavedPosts() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch (err) {
        return [];
      }
    }

    function savePosts(posts) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    }

    function renderGuestbook() {
      const userPosts = loadSavedPosts();
      const allPosts = userPosts.concat(defaultPosts);
      guestbookList.innerHTML = '';

      allPosts.forEach(function (post) {
        const article = document.createElement('article');
        article.className = 'card guest-post';

        const badgeClass = post.type === '책 추천' ? 'badge badge-orange' : 'badge';
        const bookInfoHtml = (post.type === '책 추천' && post.bookTitle)
          ? '<div class="book-recommend-banner">' +
              '<span>추천 도서: <strong>' + post.bookTitle + '</strong></span>' +
              '<span class="star-text">' + formatStars(post.rating) + '</span>' +
            '</div>'
          : '';

        const deleteBtnHtml = post.isSample
          ? ''
          : '<button type="button" class="btn btn-outline delete-post-btn" data-id="' + post.id + '">삭제</button>';

        article.innerHTML =
          '<div style="flex: 1;">' +
            '<div class="post-meta">' +
              '<span class="' + badgeClass + '">' + post.type + '</span>' +
              '<span class="badge">' + post.category + '</span>' +
              '<strong>' + post.title + '</strong>' +
              '<span class="helper-text">by ' + post.name + ' · ' + post.date + '</span>' +
            '</div>' +
            bookInfoHtml +
            '<p>' + post.content + '</p>' +
          '</div>' +
          deleteBtnHtml;

        guestbookList.appendChild(article);
      });

      const deleteBtns = guestbookList.querySelectorAll('.delete-post-btn');
      deleteBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          const targetId = btn.dataset.id;
          const updated = loadSavedPosts().filter(function (p) { return p.id !== targetId; });
          savePosts(updated);
          renderGuestbook();
        });
      });
    }

    // [이벤트] change: '책 추천' / '한줄 방명록' 라디오 선택에 따라 도서·평점 입력칸 토글
    postTypeRadios.forEach(function (radio) {
      radio.addEventListener('change', function () {
        if (radio.value === '책 추천' && radio.checked) {
          bookFieldsWrap.style.display = 'block';
          bookTitleInput.required = true;
        } else {
          bookFieldsWrap.style.display = 'none';
          bookTitleInput.required = false;
        }
      });
    });

    // [이벤트] input: 평점 슬라이더 조절 시 별점 텍스트 실시간 업데이트
    if (bookRatingInput && ratingStarsDisplay) {
      bookRatingInput.addEventListener('input', function () {
        ratingStarsDisplay.textContent = formatStars(bookRatingInput.value);
      });
    }

    // [이벤트] input: 방명록 내용 실시간 글자 수 카운트
    postContent.addEventListener('input', function () {
      charCount.textContent = postContent.value.length + ' / 150자';
    });

    // [이벤트] submit: 새 추천 책 / 방명록 등록
    visitorForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const guestName = document.getElementById('guestName').value.trim();
      const postType = document.querySelector('input[name="postType"]:checked').value;
      const bookTitle = bookTitleInput ? bookTitleInput.value.trim() : '';
      const bookRating = bookRatingInput ? Number(bookRatingInput.value) : 5;
      const postTitle = document.getElementById('postTitle').value.trim();
      const postCategory = document.getElementById('postCategory').value;
      const contentText = postContent.value.trim();

      const today = new Date().toISOString().slice(0, 10);
      const newPost = {
        id: 'post-' + Date.now(),
        name: guestName,
        type: postType,
        bookTitle: postType === '책 추천' ? bookTitle : '',
        rating: postType === '책 추천' ? bookRating : 0,
        title: postTitle,
        category: postCategory,
        content: contentText,
        date: today,
        isSample: false
      };

      const currentPosts = loadSavedPosts();
      currentPosts.unshift(newPost);
      savePosts(currentPosts);

      visitorForm.reset();
      bookFieldsWrap.style.display = 'block';
      bookTitleInput.required = true;
      if (ratingStarsDisplay) {
        ratingStarsDisplay.textContent = formatStars(5);
      }
      charCount.textContent = '0 / 150자';
      renderGuestbook();
    });

    renderGuestbook();
  }
});