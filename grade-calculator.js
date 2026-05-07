/* Helpers */
function pct(earned, total) {
    return total > 0 ? (earned / total) * 100 : null;
}

function letterGrade(p) {
    if (p >= 93) return "A";
    if (p >= 90) return "A−";
    if (p >= 87) return "B+";
    if (p >= 83) return "B";
    if (p >= 80) return "B−";
    if (p >= 77) return "C+";
    if (p >= 73) return "C";
    if (p >= 70) return "C−";
    if (p >= 67) return "D+";
    if (p >= 60) return "D";
    return "F";
}

/* Per-row % badges */
function updateRowPct(row) {
    const earned = parseFloat(row.querySelector(".earned")?.value);
    const total = parseFloat(row.querySelector(".total")?.value);
    const out = row.querySelector(".row-pct");
    if (!out) return;
    const p = pct(earned, total);
    out.textContent = p !== null && !isNaN(p) ? p.toFixed(1) + "%" : "—";
}

/* Per-category score */
function updateCategoryScore(card) {
    const id = card.dataset.category;
    const out = document.getElementById("cat-score-" + id);
    if (!out) return;

    let totalEarned = 0,
        totalPossible = 0;
    card.querySelectorAll("tbody tr").forEach((row) => {
        const e = parseFloat(row.querySelector(".earned")?.value);
        const t = parseFloat(row.querySelector(".total")?.value);
        if (!isNaN(e) && !isNaN(t) && t > 0) {
            totalEarned += e;
            totalPossible += t;
        }
    });

    if (totalPossible === 0) {
        out.textContent = "—";
        out.className = "category-score";
        return;
    }
    const p = (totalEarned / totalPossible) * 100;
    out.textContent = p.toFixed(1) + "%";
    out.className = "category-score" + (p < 70 ? " warn" : "");
}

/* Overall weighted grade */
function updateOverall() {
    let weightedSum = 0,
        totalWeight = 0;

    document.querySelectorAll(".category").forEach((card) => {
        const id = card.dataset.category;
        const wInput = document.getElementById("cat-weight-" + id);
        const weight = parseFloat(wInput?.value);
        if (isNaN(weight) || weight <= 0) return;

        let earned = 0,
            possible = 0;
        card.querySelectorAll("tbody tr").forEach((row) => {
            const e = parseFloat(row.querySelector(".earned")?.value);
            const t = parseFloat(row.querySelector(".total")?.value);
            if (!isNaN(e) && !isNaN(t) && t > 0) {
                earned += e;
                possible += t;
            }
        });

        if (possible > 0) {
            weightedSum += (earned / possible) * weight;
            totalWeight += weight;
        }
    });

    const scoreEl = document.getElementById("overall-score");
    const letterEl = document.getElementById("overall-letter");
    const noteEl = document.querySelector(".summary-note");

    if (totalWeight === 0) {
        scoreEl.textContent = "—";
        letterEl.textContent = "";
        noteEl.textContent =
            "Enter scores above to calculate your weighted grade.";
        return;
    }

    const display = (weightedSum / totalWeight) * 100;
    scoreEl.textContent = display.toFixed(2) + "%";
    letterEl.textContent = letterGrade(display);
    noteEl.textContent =
        "Based on " + totalWeight.toFixed(0) + "% of total weight entered.";
}

/* Recalculate everything */
function recalcAll() {
    document.querySelectorAll(".category").forEach((card) => {
        card.querySelectorAll("tbody tr").forEach((row) => updateRowPct(row));
        updateCategoryScore(card);
    });
    updateOverall();
}

/* Add / Delete rows */
function addRow(tbody) {
    const newRow = document.createElement("tr");
    newRow.innerHTML = `
    <th scope="row"><input class="row-name-input" type="text" placeholder="Grade item" aria-label="Grade item name" /></th>
    <td><input class="row-points-input earned" type="number" placeholder="0" min="0" aria-label="Points earned" /></td>
    <td><input class="row-points-input total"  type="number" placeholder="100" min="0" aria-label="Points total" /></td>
    <td><output class="row-pct" aria-live="polite">—</output></td>
  `;
    tbody.appendChild(newRow);
    newRow.querySelector(".row-name-input").focus();
}

function deleteLastRow(tbody) {
    const rows = tbody.querySelectorAll("tr");
    if (rows.length > 1) rows[rows.length - 1].remove();
}

/* Add / Remove categories */
let categoryCounter = 0;

function addCategory() {
    categoryCounter++;
    const id = "custom-" + categoryCounter;
    const card = document.createElement("article");
    card.className = "category";
    card.dataset.category = id;
    card.innerHTML = `
    <div class="category-header">
      <span class="category-dot" aria-hidden="true"></span>
      <input class="category-name-input" id="cat-name-${id}" type="text" value="New Category" aria-label="Category name" />
      <span class="category-weight-label">Weight</span>
      <input class="category-weight-input" id="cat-weight-${id}" type="number" value="0" min="0" max="100" aria-label="Category weight %" />
      <span class="category-weight-label">%</span>
      <output class="category-score" id="cat-score-${id}" aria-live="polite">—</output>
      <button type="button" class="btn-remove-category" aria-label="Remove category">✕</button>
    </div>
    <div class="grade-table-wrap">
      <table aria-label="New category grades">
        <thead>
          <tr>
            <th scope="col">Grade Item</th>
            <th scope="col">Points Earned</th>
            <th scope="col">Points Total</th>
            <th scope="col">%</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row"><input class="row-name-input" type="text" placeholder="Grade item" aria-label="Grade item name" /></th>
            <td><input class="row-points-input earned" type="number" placeholder="0" min="0" aria-label="Points earned" /></td>
            <td><input class="row-points-input total"  type="number" placeholder="100" min="0" value="100" aria-label="Points total" /></td>
            <td><output class="row-pct" aria-live="polite">—</output></td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="card-footer">
      <button type="button" class="btn btn-add" aria-label="Add row">+ Add Row</button>
      <button type="button" class="btn btn-danger btn-del" aria-label="Delete last row">− Delete Row</button>
    </div>
  `;

    // Insert before the add-category button wrapper
    const addWrap = document.querySelector(".add-category-wrap");
    addWrap.parentNode.insertBefore(card, addWrap);

    card.querySelector(".category-name-input").select();
    recalcAll();
}

function removeCategory(card) {
    card.remove();
    updateOverall();
}

/* Event delegation */
document.getElementById("gradeForm").addEventListener("input", (e) => {
    const row = e.target.closest("tr");
    const card = e.target.closest(".category");
    if (row) updateRowPct(row);
    if (card) updateCategoryScore(card);
    updateOverall();
});

document.getElementById("gradeForm").addEventListener("click", (e) => {
    const card = e.target.closest(".category");
    if (card) {
        const tbody = card.querySelector("tbody");
        if (e.target.closest(".btn-add")) {
            addRow(tbody);
            recalcAll();
        }
        if (e.target.closest(".btn-del")) {
            deleteLastRow(tbody);
            recalcAll();
        }
        if (e.target.closest(".btn-remove-category")) {
            removeCategory(card);
        }
    }
});

document
    .getElementById("btnAddCategory")
    .addEventListener("click", addCategory);

/* Init */
recalcAll();
