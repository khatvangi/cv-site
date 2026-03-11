// publications.js -- fetches and renders publications from JSON data
// groups by year (descending), boldens Kiran's name in author lists

// all known variants of Kiran's name in published papers
const AUTHOR_VARIANTS = [
  "Boggavarapu Kiran",
  "Boggavarapu, Kiran",
  "Kiran Boggavarapu",
  "Kiran, Boggavarapu",
  "B. Kiran",
  "B Kiran",
  "Kiran, B.",
  "Kiran B.",
  "Kiran, B"
];

// flag display labels and colors
const FLAG_LABELS = {
  "editors-choice": { label: "Editor's Choice", color: "bg-teal-100 text-teal-800" },
  "vip-paper": { label: "VIP Paper", color: "bg-amber-100 text-amber-800" },
  "nature-highlights": { label: "Nature Highlights", color: "bg-emerald-100 text-emerald-800" }
};

// bold Kiran's name in the author string using simple string matching (no regex)
function boldAuthorName(authorStr) {
  const lower = authorStr.toLowerCase();
  for (const variant of AUTHOR_VARIANTS) {
    const idx = lower.indexOf(variant.toLowerCase());
    if (idx !== -1) {
      // extract the exact original-case substring and wrap in <strong>
      const original = authorStr.substring(idx, idx + variant.length);
      return authorStr.substring(0, idx) +
        "<strong>" + original + "</strong>" +
        authorStr.substring(idx + variant.length);
    }
  }
  return authorStr;
}

// render a single publication entry
function renderPublication(pub) {
  const authors = boldAuthorName(pub.authors);

  // build citation details: journal, volume, issue, pages, year
  let citation = "<em>" + pub.journal + "</em>";
  if (pub.volume) {
    citation += " <strong>" + pub.volume + "</strong>";
  }
  if (pub.issue) {
    citation += "(" + pub.issue + ")";
  }
  if (pub.pages) {
    citation += ", " + pub.pages;
  }
  citation += " (" + pub.year + ")";

  // flag badges
  let badges = "";
  if (pub.flags && pub.flags.length > 0) {
    badges = pub.flags.map(function(flag) {
      const info = FLAG_LABELS[flag] || { label: flag, color: "bg-gray-100 text-gray-700" };
      return '<span class="inline-block text-xs font-semibold px-2 py-0.5 rounded-full ml-2 ' +
        info.color + '">' + info.label + '</span>';
    }).join("");
  }

  return '<div class="mb-4 pb-4 border-b border-primary-100/50 last:border-b-0">' +
    '<div class="flex items-start gap-3">' +
      '<span class="text-primary-400 font-mono text-sm mt-0.5 shrink-0 w-8 text-right">' + pub.number + '.</span>' +
      '<div class="flex-1 min-w-0">' +
        '<p class="text-sm leading-relaxed text-primary-900">' +
          authors + ', ' +
          '"<span class="text-primary-700">' + pub.title + '</span>," ' +
          citation +
          badges +
        '</p>' +
      '</div>' +
    '</div>' +
  '</div>';
}

// group publications by year
function groupByYear(pubs) {
  var groups = {};
  pubs.forEach(function(pub) {
    if (!groups[pub.year]) {
      groups[pub.year] = [];
    }
    groups[pub.year].push(pub);
  });
  return groups;
}

// main render function
function renderPublications(pubs) {
  var container = document.getElementById("publications-list");
  if (!container) {
    console.error("publications-list container not found");
    return;
  }

  if (!pubs || pubs.length === 0) {
    container.innerHTML = '<p class="text-primary-500 text-center py-8">No publications found.</p>';
    return;
  }

  // total count header
  var html = '<p class="text-lg font-semibold text-primary-700 mb-8">' +
    pubs.length + ' Publications</p>';

  // group by year, sort years descending
  var groups = groupByYear(pubs);
  var years = Object.keys(groups).map(Number).sort(function(a, b) { return b - a; });

  years.forEach(function(year) {
    // sort papers within each year by number ascending (matching CV order)
    var yearPubs = groups[year].sort(function(a, b) { return a.number - b.number; });

    html += '<div class="mb-8">' +
      '<h3 class="text-lg font-bold text-primary-600 mb-4 border-b border-primary-200 pb-2">' +
        year +
      '</h3>' +
      '<div>';

    yearPubs.forEach(function(pub) {
      html += renderPublication(pub);
    });

    html += '</div></div>';
  });

  container.innerHTML = html;
}

// load and render on DOM ready
document.addEventListener("DOMContentLoaded", function() {
  var container = document.getElementById("publications-list");

  // show loading state
  if (container) {
    container.innerHTML = '<p class="text-primary-400 text-center py-8">Loading publications...</p>';
  }

  fetch("data/publications.json")
    .then(function(response) {
      if (!response.ok) {
        throw new Error("Failed to load publications: " + response.status);
      }
      return response.json();
    })
    .then(function(pubs) {
      renderPublications(pubs);
    })
    .catch(function(err) {
      console.error("Error loading publications:", err);
      if (container) {
        container.innerHTML = '<p class="text-red-500 text-center py-8">Unable to load publications. Please try again later.</p>';
      }
    });
});
