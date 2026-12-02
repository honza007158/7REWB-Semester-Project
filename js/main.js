(() => {
  const hero = document.getElementById("hero");
  if (hero && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.addEventListener("load", () => bootstrap.Carousel.getOrCreateInstance(hero).pause(), {once:true});
  }

  document.querySelectorAll(".needs-validation").forEach(form => {
    form.addEventListener("submit", e => {
      e.preventDefault();
      if (!form.checkValidity()) { e.stopPropagation(); }
      else { bootstrap.Toast.getOrCreateInstance(document.getElementById("saveToast")).show(); form.reset(); }
      form.classList.add("was-validated");
    });
    form.addEventListener("reset", () => form.classList.remove("was-validated"));
  });
  const tbl = document.getElementById("partnerTable");
  if (tbl && typeof partners !== "undefined") {
    const dt = new DataTable("#partnerTable", {
      data: partners, pageLength: 10,
      columns: [
        {title:"#", data:"id"}, {title:"University", data:"name"}, {title:"Country", data:"country"},
        {title:"City", data:"city"}, {title:"Programme", data:"type"}, {title:"Field", data:"field"}, {title:"Places", data:"places"},
        {title:"", data:null, orderable:false, searchable:false, render:() => '<button class="btn btn-sm btn-outline-primary detail-btn"><i class="bi bi-eye me-1"></i>Detail</button>'}
      ]
    });
    const modal = new bootstrap.Modal("#detailModal");
    tbl.addEventListener("click", e => {
      const btn = e.target.closest(".detail-btn"); if (!btn) return;
      const d = dt.row(btn.closest("tr")).data();
      document.getElementById("detailTitle").textContent = d.name;
      document.getElementById("detailBody").innerHTML =
        [["Country",d.country],["City",d.city],["Programme",d.type],["Field of study",d.field],["Available places",d.places],["Stay length",d.months+" months"],["Next deadline",d.deadline]]
        .map(([k,v]) => `<dt class="col-5">${k}</dt><dd class="col-7">${v}</dd>`).join("");
      modal.show();
    });
  }
})();
