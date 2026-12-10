PersonalHomeScreen
==================

A basic home screen you can use as your browser's home page. It's essentially a personal portal page that cleanly displays all of your favorite links all in one place.

I uploaded this project, because I had many people ask me what I had on my screen over the years. And this basic HTML page was the answer.

This is a stripped down version of what I use for my own personal needs, but should be suitable for whoever may want it. Honestly, it's just an HTML page with some javascript. Use it as you see fit.  I have found over the years that I prefer this view to those offered by Chrome or Safari's personal home page or recently browsed pages. 

**[▶ Try it live](https://wonjyou.github.io/PersonalHomeScreen/)**

[![The home screen: a clock and date beside tiles of news, favorites, search, personal and professional links](screenshot.png)](https://wonjyou.github.io/PersonalHomeScreen/)

## Reddit News

Reddit no longer answers anonymous requests, so the Reddit News tile needs a free Reddit app client ID before it shows headlines:

1. Sign in at https://www.reddit.com/prefs/apps and click **create another app**.
2. Choose **installed app**, give it a name, and enter any redirect URI (`http://localhost` is fine).
3. Copy the ID shown under the app's name and paste it into `REDDIT_CLIENT_ID` at the top of `js/redditjson.js`.

The ID is public and safe to commit. `REDDIT_SUBREDDIT` and `REDDIT_COUNT` in the same file pick the subreddit and how many headlines to show. Until an ID is set, the tile says so instead of loading.
