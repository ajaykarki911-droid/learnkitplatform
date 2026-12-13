(function () {
  let currentSubject = 'math';
  let currentGrade = 'all';

  const topicList = document.getElementById('topicList');
  const subjectBlurb = document.getElementById('subjectBlurb');
  const planBanner = document.getElementById('planBanner');

  function renderPlanBanner() {
    const user = lkGetUser();
    if (!user) {
      planBanner.innerHTML = 'Browsing as a guest — <a href="auth.html">create a free account</a> to save your progress.';
    } else if (!user.subscribed) {
      planBanner.innerHTML = 'You\'re on the <strong>Free Preview</strong> plan. <a href="pricing.html">Subscribe</a> for full access to every chapter.';
    } else {
      const planName = (LK_PLANS[user.plan] || {}).name || user.plan;
      planBanner.innerHTML = 'You\'re subscribed on the <strong>' + lkEscape(planName) + '</strong> plan. Full access unlocked.';
    }
  }

  function topicCardHtml(topic, idx) {
    const user = lkGetUser();
    const locked = !topic.free && !(user && user.subscribed);
    const done = user && user.completed && user.completed.includes(topic.id);
    return (
      '<article class="topic-card' + (locked ? ' is-locked' : '') + '">' +
        '<div class="topic-thumb" data-video="' + topic.videoId + '" data-id="' + topic.id + '" data-title="' + lkEscape(topic.title) + '" data-desc="' + lkEscape(topic.description) + '" data-locked="' + locked + '">' +
          '<img src="https://img.youtube.com/vi/' + topic.videoId + '/mqdefault.jpg" alt="' + lkEscape(topic.title) + ' video thumbnail" loading="lazy">' +
          '<span class="topic-play">' + (locked ? '&#128274;' : '&#9658;') + '</span>' +
          (topic.free ? '<span class="topic-free-badge">Free preview</span>' : '') +
          (done ? '<span class="topic-done-badge">&#10003; Done</span>' : '') +
        '</div>' +
        '<div class="topic-body">' +
          '<span class="topic-grade">Grade ' + topic.grade + ' &middot; ' + lkEscape(topic.chapter) + '</span>' +
          '<h3>' + lkEscape(topic.title) + '</h3>' +
          '<p>' + lkEscape(topic.description) + '</p>' +
        '</div>' +
      '</article>'
    );
  }

  function render() {
    const subject = LK_SUBJECTS[currentSubject];
    subjectBlurb.textContent = subject.blurb;
    let topics = lkAllTopics(currentSubject);
    if (currentGrade !== 'all') {
      topics = topics.filter(t => String(t.grade) === currentGrade);
    }
    if (topics.length === 0) {
      topicList.innerHTML = '<p class="empty-note">No lessons yet for this grade in ' + lkEscape(subject.name) + '.</p>';
      return;
    }
    topicList.innerHTML = topics.map(topicCardHtml).join('');

    topicList.querySelectorAll('.topic-thumb').forEach(el => {
      el.addEventListener('click', () => {
        const locked = el.getAttribute('data-locked') === 'true';
        if (locked) {
          openLockedModal();
        } else {
          openVideoModal(
            el.getAttribute('data-video'),
            el.getAttribute('data-title'),
            el.getAttribute('data-desc'),
            el.getAttribute('data-id')
          );
        }
      });
    });

    renderPlanBanner();
  }

  // ---- Tabs ----
  document.querySelectorAll('.subject-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.subject-tab').forEach(b => { b.classList.remove('is-active'); b.setAttribute('aria-selected','false'); });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected','true');
      currentSubject = btn.getAttribute('data-subject');
      render();
    });
  });

  // ---- Grade filter ----
  document.querySelectorAll('.grade-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.grade-pill').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      currentGrade = btn.getAttribute('data-grade');
      render();
    });
  });

  // ---- Video modal ----
  const videoModal = document.getElementById('videoModal');
  const videoFrameWrap = document.getElementById('videoFrameWrap');
  const videoModalTitle = document.getElementById('videoModalTitle');
  const videoModalDesc = document.getElementById('videoModalDesc');
  const markCompleteBtn = document.getElementById('markCompleteBtn');
  let activeTopicId = null;

  function openVideoModal(videoId, title, desc, topicId) {
    activeTopicId = topicId;
    videoFrameWrap.innerHTML = '<iframe width="100%" height="100%" src="https://www.youtube.com/embed/' + videoId + '" title="' + title + '" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    videoModalTitle.textContent = title;
    videoModalDesc.textContent = desc;
    const user = lkGetUser();
    markCompleteBtn.style.display = user ? 'inline-flex' : 'none';
    markCompleteBtn.textContent = (user && user.completed.includes(topicId)) ? 'Completed \u2713' : 'Mark as complete';
    videoModal.classList.add('is-open');
    videoModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeVideoModal() {
    videoModal.classList.remove('is-open');
    videoModal.setAttribute('aria-hidden', 'true');
    videoFrameWrap.innerHTML = '';
    document.body.style.overflow = '';
    render();
  }

  document.getElementById('videoModalClose').addEventListener('click', closeVideoModal);
  videoModal.addEventListener('click', (e) => { if (e.target === videoModal) closeVideoModal(); });

  markCompleteBtn.addEventListener('click', () => {
    if (activeTopicId) {
      lkMarkComplete(activeTopicId);
      markCompleteBtn.textContent = 'Completed \u2713';
    }
  });

  // ---- Locked modal ----
  const lockedModal = document.getElementById('lockedModal');
  function openLockedModal() {
    lockedModal.classList.add('is-open');
    lockedModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeLockedModal() {
    lockedModal.classList.remove('is-open');
    lockedModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  document.getElementById('lockedModalClose').addEventListener('click', closeLockedModal);
  lockedModal.addEventListener('click', (e) => { if (e.target === lockedModal) closeLockedModal(); });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (videoModal.classList.contains('is-open')) closeVideoModal();
    if (lockedModal.classList.contains('is-open')) closeLockedModal();
  });

  render();
})();
