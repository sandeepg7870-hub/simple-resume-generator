let rowCount = 1;

function addRow() {
    rowCount++;
    const inTbody = document.getElementById('input-acad-body');
    const outTbody = document.getElementById('out-acad-body');

    // Add to input form
    const trIn = document.createElement('tr');
    trIn.id = `in-row-${rowCount}`;
    trIn.innerHTML = `
        <td><input type="text" id="in-qual${rowCount}" placeholder="Qualification"></td>
        <td><input type="text" id="in-year${rowCount}" placeholder="Year"></td>
        <td><input type="text" id="in-board${rowCount}" placeholder="BOARD"></td>
        <td><input type="text" id="in-total${rowCount}" placeholder="Total"></td>
        <td><input type="text" id="in-obt${rowCount}" placeholder="Obtained"></td>
        <td><input type="text" id="in-perc${rowCount}" placeholder="%"></td>
        <td><button type="button" onclick="deleteRow(${rowCount})" style="color: white; background-color: #dc3545; border: none; border-radius: 4px; padding: 4px 8px; cursor: pointer; font-weight: bold; font-size: 12px; display: flex; align-items: center; justify-content: center; width: 100%;">X</button></td>
    `;
    inTbody.appendChild(trIn);

    // Add to preview table
    const trOut = document.createElement('tr');
    trOut.id = `out-row-${rowCount}`;
    trOut.innerHTML = `
        <td id="out-qual${rowCount}"></td>
        <td id="out-year${rowCount}"></td>
        <td id="out-board${rowCount}"></td>
        <td id="out-total${rowCount}"></td>
        <td id="out-obt${rowCount}"></td>
        <td id="out-perc${rowCount}"></td>
    `;
    outTbody.appendChild(trOut);
}

function deleteRow(id) {
    const inRow = document.getElementById(`in-row-${id}`);
    const outRow = document.getElementById(`out-row-${id}`);
    if (inRow) inRow.remove();
    if (outRow) outRow.remove();
}

function updatePreview() {
    // Straightforward mapping mappings
    const simpleFields = [
        'name', 'vill', 'po', 'ps', 'dist', 'state', 'pin', 'contact', 'email', 'aadhaar',
        'father', 'mother', 'dob', 'sex', 'nationality', 'religion', 'caste', 'marital', 'lang',
        'prof', 'place', 'date'
    ];

    simpleFields.forEach(id => {
        const inEl = document.getElementById('in-' + id);
        const outEl = document.getElementById('out-' + id);
        if (inEl && outEl) {
            outEl.textContent = inEl.value;
        }
    });

    // Academic Table mappings
    for (let i = 1; i <= rowCount; i++) {
        // Automatically calculate percentage
        const totalEl = document.getElementById(`in-total${i}`);
        const obtEl = document.getElementById(`in-obt${i}`);
        const percEl = document.getElementById(`in-perc${i}`);
        
        if (totalEl && obtEl && percEl) {
            const totalStr = totalEl.value.trim();
            const obtStr = obtEl.value.trim();
            
            if (totalStr !== '' || obtStr !== '') {
                const total = parseFloat(totalStr);
                const obt = parseFloat(obtStr);
                
                if (!isNaN(total) && !isNaN(obt) && total > 0) {
                    percEl.value = ((obt / total) * 100).toFixed(2) + '%';
                } else if (totalStr === '' || isNaN(total) || total === 0) {
                    percEl.value = ''; // Leave blank if invalid or zero
                }
            }
        }

        ['qual', 'year', 'board', 'total', 'obt', 'perc'].forEach(col => {
            const inEl = document.getElementById(`in-${col}${i}`);
            const outEl = document.getElementById(`out-${col}${i}`);
            if (inEl && outEl) {
                outEl.textContent = inEl.value;
            }
        });
    }
}

function handleImage(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = document.getElementById('preview-img');
            const placeholder = document.getElementById('photo-placeholder');
            img.src = e.target.result;
            img.style.display = 'block';
            placeholder.style.display = 'none';
        }
        reader.readAsDataURL(file);
    }
}

// Attach listeners using event delegation to support dynamically added rows
document.body.addEventListener('input', function(e) {
    const tag = e.target.tagName.toLowerCase();
    if ((tag === 'input' && e.target.type !== 'file') || tag === 'select') {
        updatePreview();
    }
});

// Initial call to set any default values
updatePreview();
