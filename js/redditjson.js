// Reddit News tile
//
// Reddit no longer answers anonymous requests, so this uses its official API
// with an "installed app" client ID. The ID is public and safe to commit.
//
// To get one: sign in at https://www.reddit.com/prefs/apps, click
// "create another app", choose "installed app", give it a name and any
// redirect URI (http://localhost is fine), then copy the ID shown under the
// app's name and paste it below.

var REDDIT_CLIENT_ID = '';
var REDDIT_SUBREDDIT = 'news';
var REDDIT_COUNT = 5;

$(function () {

  if (!REDDIT_CLIENT_ID) {
    showMessage('Add a Reddit client ID in js/redditjson.js to show headlines here.');
    return;
  }

  getToken()
    .then(function (token) {
      return $.ajax({
        url: 'https://oauth.reddit.com/r/' + REDDIT_SUBREDDIT + '/new?limit=' + REDDIT_COUNT + '&raw_json=1',
        headers: { Authorization: 'bearer ' + token }
      });
    })
    .then(render, function () {
      localStorage.removeItem('redditToken');
      showMessage("Couldn't load Reddit right now.");
    });

  // App-only token for an installed app: no user login and no secret needed.
  // Tokens last an hour, so one is kept in localStorage and reused.
  function getToken() {
    var cached = JSON.parse(localStorage.getItem('redditToken') || 'null');
    if (cached && cached.expires > Date.now() + 60000) {
      return $.Deferred().resolve(cached.token).promise();
    }
    return $.ajax({
      url: 'https://www.reddit.com/api/v1/access_token',
      method: 'POST',
      headers: { Authorization: 'Basic ' + btoa(REDDIT_CLIENT_ID + ':') },
      data: {
        grant_type: 'https://oauth.reddit.com/grants/installed_client',
        device_id: deviceId()
      }
    }).then(function (res) {
      localStorage.setItem('redditToken', JSON.stringify({
        token: res.access_token,
        expires: Date.now() + res.expires_in * 1000
      }));
      return res.access_token;
    });
  }

  // Reddit asks installed apps for a stable random ID of 20 to 30 characters.
  function deviceId() {
    var id = localStorage.getItem('redditDeviceId');
    if (!id) {
      var chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
      var bytes = crypto.getRandomValues(new Uint8Array(24));
      id = Array.prototype.map.call(bytes, function (b) { return chars[b % chars.length]; }).join('');
      localStorage.setItem('redditDeviceId', id);
    }
    return id;
  }

  function render(json) {
    var $content = $('#content').empty();
    $.each(json.data.children, function (i, child) {
      var post = child.data;
      var href = /^https?:\/\//.test(post.url) ? post.url : 'https://www.reddit.com' + post.permalink;
      $('<div class="linkdetails">')
        .append($('<a target="_blank" rel="noopener">').attr('href', href).text(post.title))
        .append($('<p class="subrdt">').text(timeSince(post.created_utc) + ' with ' + post.score + (post.score === 1 ? ' vote' : ' votes')))
        .appendTo($content);
    });
    $('#spinner').fadeOut();
  }

  function showMessage(text) {
    $('#spinner').hide();
    $('#content').empty().append($('<p class="reddit-message">').text(text));
  }

  // Time since a post was made, e.g. "5 minutes ago".
  // Based on http://stackoverflow.com/a/3177838/477958
  function timeSince(date) {
    var seconds = Math.floor(Date.now() / 1000 - date);
    var units = [[31536000, 'year'], [2592000, 'month'], [86400, 'day'], [3600, 'hour'], [60, 'minute']];
    for (var i = 0; i < units.length; i++) {
      var n = Math.floor(seconds / units[i][0]);
      if (n >= 1) return n + ' ' + units[i][1] + (n === 1 ? '' : 's') + ' ago';
    }
    return seconds + ' seconds ago';
  }
});
