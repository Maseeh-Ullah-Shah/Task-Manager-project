
  
  //  STEP 1: Keep a counter for unique task IDs

  let taskCounter = 0;

  // ─────────────────────────────────────────────
  //  STEP 2: Category icons map
  // ─────────────────────────────────────────────
  const icons = {
    work: '💼',
    study: '📚',
    personal: '🏠',
    health: '🏋️',
    '': '📌'
  };

  // ─────────────────────────────────────────────
  //  STEP 3: Reference all the elements we need
  // ─────────────────────────────────────────────
  const taskInput      = document.getElementById('task-input');
  const categorySelect = document.getElementById('category-select');
  const addBtn         = document.getElementById('add-btn');
  const taskList       = document.getElementById('task-list');
  const emptyMsg       = document.getElementById('empty-msg');

  const statTotal   = document.getElementById('stat-total');
  const statDone    = document.getElementById('stat-done');
  const statPending = document.getElementById('stat-pending');

  // ─────────────────────────────────────────────
  //  STEP 4: Update the stats counters
  // ─────────────────────────────────────────────
  function updateStats() {
    // Use querySelectorAll to count all cards
    const all       = document.querySelectorAll('.task-card');
    // Use attribute selector to count completed ones
    const completed = document.querySelectorAll('.task-card[data-status="completed"]');

    statTotal.textContent   = all.length;
    statDone.textContent    = completed.length;
    statPending.textContent = all.length - completed.length;

    // Show/hide empty message
    emptyMsg.style.display = all.length === 0 ? 'block' : 'none';
  }

  // ─────────────────────────────────────────────
  //  STEP 5: Main function — create a task card
  //          using DOM APIs (no innerHTML)
  // ─────────────────────────────────────────────
  function createTaskCard(title, category) {
    taskCounter++;

    const taskId = 'task-' + taskCounter;
    const icon   = icons[category] || '📌';

    // --- createElement: build each piece ---

    // 1. Outer card div
    const card = document.createElement('div');
    card.classList.add('task-card');

    // 2. Set custom data attributes (Assignment requirement)
    card.setAttribute('data-id', taskId);
    card.setAttribute('data-status', 'todo');
    card.setAttribute('data-category', category || 'none');

    // 3. Icon box
    const iconBox = document.createElement('div');
    iconBox.classList.add('task-icon');
    iconBox.textContent = icon;

    // 4. Body wrapper
    const body = document.createElement('div');
    body.classList.add('task-body');

    // 5. Title using createTextNode
    const titleEl = document.createElement('p');
    titleEl.classList.add('task-title');
    const titleText = document.createTextNode(title);  // createTextNode usage
    titleEl.appendChild(titleText);

    // 6. Meta row (badges)
    const meta = document.createElement('div');
    meta.classList.add('task-meta');

    const catBadge = document.createElement('span');
    catBadge.classList.add('badge', 'badge-cat');
    catBadge.textContent = category ? category.toUpperCase() : 'GENERAL';

    const statusBadge = document.createElement('span');
    statusBadge.classList.add('badge', 'badge-todo');
    statusBadge.textContent = 'To Do';

    meta.append(catBadge, statusBadge);

    // 7. ID display (shows data-id attribute value)
    const idEl = document.createElement('p');
    idEl.classList.add('task-id');
    idEl.textContent = 'ID: ' + taskId;

    // Assemble body
    body.append(titleEl, meta, idEl);

    // 8. Action buttons
    const actions = document.createElement('div');
    actions.classList.add('task-actions');

    const completeBtn = document.createElement('button');
    completeBtn.classList.add('btn-complete');
    completeBtn.textContent = 'Complete';

    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('btn-delete');
    deleteBtn.textContent = 'Delete';

    actions.append(completeBtn, deleteBtn);

    // 9. Final assembly — append all into card
    card.append(iconBox, body, actions);

    // ── EVENT DELEGATION & HANDLING ──

    // Complete button: toggle data-status attribute
    completeBtn.addEventListener('click', function () {
      const currentStatus = card.getAttribute('data-status');  // getAttribute

      if (currentStatus === 'todo') {
        card.setAttribute('data-status', 'completed');          // setAttribute
        card.classList.add('completed');
        statusBadge.textContent = 'Done';
        statusBadge.classList.replace('badge-todo', 'badge-done');
        completeBtn.textContent = 'Undo';
      } else {
        card.setAttribute('data-status', 'todo');
        card.classList.remove('completed');
        statusBadge.textContent = 'To Do';
        statusBadge.classList.replace('badge-done', 'badge-todo');
        completeBtn.textContent = 'Complete';
      }

      updateStats();
    });

    // Delete button: remove card from DOM
    deleteBtn.addEventListener('click', function () {
      // Remove the card from its parent using removeChild
      taskList.removeChild(card);
      updateStats();
    });

    return card;
  }

  // ─────────────────────────────────────────────
  //  STEP 6: Add Task — called when button clicked
  // ─────────────────────────────────────────────
  function addTask() {
    const title    = taskInput.value.trim();      // .value = live DOM property
    const category = categorySelect.value;

    if (!title) {
      taskInput.focus();
      taskInput.style.borderColor = '#dc2626';
      setTimeout(() => { taskInput.style.borderColor = ''; }, 1200);
      return;
    }

    // Create the card element
    const card = createTaskCard(title, category);

    // Append to the task list (appears instantly, no page refresh)
    taskList.appendChild(card);

    // Clear the form
    taskInput.value = '';
    categorySelect.value = '';

    updateStats();
  }

  // ─────────────────────────────────────────────
  //  STEP 7: Event Listeners
  // ─────────────────────────────────────────────

  // Click on button
  addBtn.addEventListener('click', addTask);

  // Press Enter in input
  taskInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') addTask();
  });

  // ─────────────────────────────────────────────
  //  STEP 8: Attributes vs Properties Demo
  // ─────────────────────────────────────────────
  const demoInput  = document.getElementById('demo-input');
  const checkBtn   = document.getElementById('check-btn');
  const resultProp = document.getElementById('result-prop');
  const resultAttr = document.getElementById('result-attr');

  checkBtn.addEventListener('click', function () {
    // .value = live property (whatever user typed)
    resultProp.textContent = '"' + demoInput.value + '"';

    // getAttribute("value") = original HTML attribute (stays "Hello")
    resultAttr.textContent = '"' + demoInput.getAttribute('value') + '"';
  });

  // Live update of property result as user types
  demoInput.addEventListener('input', function () {
    resultProp.textContent = '"' + demoInput.value + '"';
    // Notice: resultAttr does NOT change — that's the point!
  });

  // ─────────────────────────────────────────────
  //  STEP 9: Init
  // ─────────────────────────────────────────────
  updateStats();