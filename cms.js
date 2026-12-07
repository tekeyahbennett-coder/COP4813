// Assignment 12 - CMS Review
// Loads cms.json and builds the comparison table.

document.addEventListener("DOMContentLoaded", loadCMSData);

function loadCMSData() {
  fetch("cms.json")
    .then(function (response) {
      if (!response.ok) {
        throw new Error("Could not load cms.json (status " + response.status + ")");
      }
      return response.json();
    })
    .then(function (data) {
      buildTable(data.systems);
      document.getElementById("research-date").textContent = data.researchDate;
    })
    .catch(function (error) {
      document.getElementById("cms-table-container").textContent =
        "Error loading CMS data: " + error.message;
    });
}

function buildTable(systems) {
  var table = document.createElement("table");
  table.id = "cms-table";

  // Header row using the column titles from the assignment
  var headers = ["Name", "Support", "Technology", "Capabilities", "Limitations", "Examples"];
  var thead = document.createElement("thead");
  var headRow = document.createElement("tr");
  headers.forEach(function (title) {
    var th = document.createElement("th");
    th.textContent = title;
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);
  table.appendChild(thead);

  // One row per CMS
  var tbody = document.createElement("tbody");
  systems.forEach(function (cms) {
    var row = document.createElement("tr");

    // Name, with the list of sources underneath
    var nameCell = document.createElement("td");
    var strong = document.createElement("strong");
    strong.textContent = cms.Name;
    nameCell.appendChild(strong);
    var srcLabel = document.createElement("div");
    srcLabel.className = "sources-label";
    srcLabel.textContent = "Sources:";
    nameCell.appendChild(srcLabel);
    nameCell.appendChild(makeLinkList(cms.Sources));
    row.appendChild(nameCell);

    row.appendChild(makeListCell(cms.Support));
    row.appendChild(makeTechCell(cms.Technology));
    row.appendChild(makeListCell(cms.Capabilities));
    row.appendChild(makeListCell(cms.Limitations));

    var exampleCell = document.createElement("td");
    exampleCell.appendChild(makeLinkList(cms.Examples));
    row.appendChild(exampleCell);

    tbody.appendChild(row);
  });
  table.appendChild(tbody);

  var container = document.getElementById("cms-table-container");
  container.innerHTML = "";
  container.appendChild(table);
}

// A table cell holding a bulleted list of strings
function makeListCell(items) {
  var td = document.createElement("td");
  var ul = document.createElement("ul");
  items.forEach(function (text) {
    var li = document.createElement("li");
    li.textContent = text;
    ul.appendChild(li);
  });
  td.appendChild(ul);
  return td;
}

// The technology stack cell: one labeled line per layer
function makeTechCell(tech) {
  var td = document.createElement("td");
  var ul = document.createElement("ul");
  var layers = [
    ["Language / platform", tech.language],
    ["Database layer", tech.database],
    ["Web server", tech.webServer],
    ["Client layer", tech.client]
  ];
  layers.forEach(function (layer) {
    var li = document.createElement("li");
    var label = document.createElement("strong");
    label.textContent = layer[0] + ": ";
    li.appendChild(label);
    li.appendChild(document.createTextNode(layer[1]));
    ul.appendChild(li);
  });
  td.appendChild(ul);
  return td;
}

// A bulleted list of links that open in a new tab
function makeLinkList(links) {
  var ul = document.createElement("ul");
  links.forEach(function (link) {
    var li = document.createElement("li");
    var a = document.createElement("a");
    a.href = link.url;
    a.textContent = link.label;
    a.target = "_blank";
    a.rel = "noopener";
    li.appendChild(a);
    ul.appendChild(li);
  });
  return ul;
}
