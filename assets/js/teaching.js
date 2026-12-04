(function () {
  var input = document.getElementById('course-search-input');
  if (!input) return;
  var groups = Array.from(document.querySelectorAll('.course-group'));
  var empty = document.getElementById('course-empty');
  input.addEventListener('input', function () {
    var query = input.value.trim().toLowerCase();
    var visibleGroups = 0;
    groups.forEach(function (group) {
      var lessons = Array.from(group.querySelectorAll('.lesson-card, .lesson-card-item'));
      var visibleLessons = 0;
      lessons.forEach(function (lesson) {
        var match = !query || lesson.dataset.search.indexOf(query) !== -1 || group.dataset.course.indexOf(query) !== -1;
        lesson.hidden = !match;
        if (match) visibleLessons += 1;
      });
      group.hidden = visibleLessons === 0;
      if (visibleLessons) visibleGroups += 1;
    });
    empty.hidden = visibleGroups !== 0;
  });
})();
