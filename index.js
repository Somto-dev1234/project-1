const Storage = (function() {
      return {
        save(expenses) {
          localStorage.setItem("expenses", JSON.stringify(expenses));
        },
        load() {
          return JSON.parse(localStorage.getItem("expenses")) || [];
        }
      };
    })();

    
    const UI = (function() {
      const expenseList = document.getElementById("expenseList");

      return {
        render(expenses) {
          expenseList.innerHTML = "";
          expenses.forEach((expense, index) => {
            const li = document.createElement("li");
            li.textContent = expense;

            const btn = document.createElement("button");
            btn.textContent = "❌";
            btn.onclick = () => Controller.deleteExpense(index);

            li.appendChild(btn);
            expenseList.appendChild(li);
          });
        }
      };
    })();

    
    const Controller = (function(Storage, UI) {
      let expenses = Storage.load();

      function addExpense(expense) {
        expenses.push(expense);
        Storage.save(expenses);
        UI.render(expenses);
      }

      function deleteExpense(index) {
        expenses.splice(index, 1);
        Storage.save(expenses);
        UI.render(expenses);
      }

      function init() {
        UI.render(expenses);
        document.getElementById("addBtn").onclick = () => {
          const input = document.getElementById("expenseInput");
          if (input.value.trim() !== "") {
            addExpense(input.value.trim());
            input.value = "";
          }
        };
      }

      return { init, deleteExpense };
    })(Storage, UI);

    Controller.init();