function openSearchPage() {
	openUILinkIn(document.getElementById('searchbar').currentEngine.getSubmission(null).uri.spec, getBoolPref('browser.search.openintab') ? 'tab' : 'current', null, null);
}

function guideTheInternet() {
	openUILinkIn('http://guide.netscape.com/', getBoolPref('browser.search.openintab') ? 'tab' : 'current', null, null);
}

function guidePeople() {
	openUILinkIn('http://guide.netscape.com/guide/people.html', getBoolPref('browser.search.openintab') ? 'tab' : 'current', null, null);
}

function guideYellowPages() {
	openUILinkIn('http://guide.netscape.com/guide/yellow_pages.html', getBoolPref('browser.search.openintab') ? 'tab' : 'current', null, null);
}

function guideWhatsNew() {
	openUILinkIn('http://guide.netscape.com/guide/whats_new.html', getBoolPref('browser.search.openintab') ? 'tab' : 'current', null, null);
}

function guideWhatsCool() {
	openUILinkIn('http://guide.netscape.com/guide/whats_cool.html', getBoolPref('browser.search.openintab') ? 'tab' : 'current', null, null);
}
