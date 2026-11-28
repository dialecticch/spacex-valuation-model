/** Static Dialectic report for the scenario on screen. Vector PDF, no external call. */
(function (root) {
  const NAMES = { colossus: "Terrestrial compute", orbital: "Orbital data centres", starlink: "Starlink", launch: "Launch" };

  function page(doc) {
    doc.setFillColor(5, 5, 7);
    doc.rect(0, 0, 595, 842, "F");
    doc.setFillColor(233, 44, 44);
    doc.rect(36, 32, 14, 14, "F");
  }

  function heading(doc, title, y) {
    doc.setTextColor(255, 255, 255);
    doc.setFont("times", "bold");
    doc.setFontSize(22);
    doc.text(title, 58, y);
  }

  function money(value) {
    return "$" + value.toFixed(2);
  }

  function billions(value) {
    const abs = Math.abs(value);
    const sign = value < 0 ? "-" : "";
    if (abs >= 1000) return sign + "$" + (abs / 1000).toFixed(2) + "T";
    return sign + "$" + abs.toFixed(1) + "B";
  }

  function download(report) {
    const Js = window.jspdf && window.jspdf.jsPDF;
    if (!Js) {
      window.alert("The PDF library did not load.");
      return;
    }
    const doc = new Js({ unit: "pt", format: "a4" });
    page(doc);
    heading(doc, "Monitoring the Situation", 48);
    doc.setFont("times", "normal");
    doc.setFontSize(11);
    doc.setTextColor(255, 255, 255);
    doc.text("SpaceX  ·  Dialectic  ·  spacex.dialectic.com", 58, 68);
    doc.setFontSize(12);
    doc.text("Your scenario   " + money(report.fair) + " per share", 36, 110);
    doc.text("Dialectic base  " + money(report.base) + "     Bear " + money(report.bear) + "     Bull " + money(report.bull), 36, 128);
    doc.text("Enterprise value " + billions(report.ev) + "    Equity " + billions(report.equity) + "    Net cash " + billions(report.netCash), 36, 146);
    doc.text("WACC " + (report.wacc * 100).toFixed(1) + "%    Terminal growth " + (report.growth * 100).toFixed(1) + "%    Shares " + Math.round(report.shares) + "M", 36, 164);
    const w = report.weights;
    doc.text("Horizon weights  " + Math.round(w.horizon5 * 100) + " / " + Math.round(w.horizon10 * 100) + " / " + Math.round(w.horizon20 * 100) + "   (years 1-5 / 5-10 / 10-20)", 36, 182);
    doc.setTextColor(233, 44, 44);
    doc.setFontSize(10);
    doc.text("Red is your scenario. White is the Dialectic base. The 2026 column in the workbook is a fourth-quarter stub for revenue and cash flow.", 36, 210, { maxWidth: 520 });

    doc.setTextColor(255, 255, 255);
    doc.setFont("times", "bold");
    doc.setFontSize(14);
    doc.text("Enterprise value by segment", 36, 250);
    const labels = report.segments;
    const maxEv = Math.max.apply(null, labels.map((row) => Math.max(row.yours, row.base, row.bear, row.bull, 1)));
    labels.forEach((row, i) => {
      const y = 280 + i * 70;
      doc.setFont("times", "normal");
      doc.setFontSize(11);
      doc.text(NAMES[row.key] || row.key, 36, y);
      const scale = 360 / maxEv;
      doc.setFillColor(255, 255, 255);
      doc.rect(160, y + 8, Math.max(0, row.base) * scale, 8, "F");
      doc.setFillColor(233, 44, 44);
      doc.rect(160, y + 20, Math.max(0, row.yours) * scale, 8, "F");
      doc.setFontSize(9);
      doc.setTextColor(255, 255, 255);
      doc.text("base " + billions(row.base) + "   yours " + billions(row.yours), 160, y + 44);
    });
    doc.setFontSize(9);
    doc.setTextColor(255, 255, 255);
    doc.text("Dialectic research. Not an offer to sell securities. Fair value is the unlevered DCF plus opening net cash.", 36, 800);

    doc.addPage();
    page(doc);
    heading(doc, "Your inputs against the base", 48);
    let y = 78;
    doc.setFontSize(8);
    doc.setFont("times", "bold");
    doc.text("Series", 36, y);
    report.years.forEach((year, i) => doc.text(String(year).slice(2), 168 + i * 40, y));
    report.rows.forEach((row) => {
      y += 28;
      if (y > 780) {
        doc.addPage();
        page(doc);
        y = 56;
      }
      doc.setFont("times", "bold");
      doc.setFontSize(8);
      doc.setTextColor(233, 44, 44);
      doc.text(row[0], 36, y);
      doc.setFont("times", "normal");
      doc.setTextColor(255, 255, 255);
      row[1].forEach((value, i) => doc.text(fmt(value), 168 + i * 40, y));
      doc.setTextColor(180, 180, 180);
      doc.text("base", 36, y + 11);
      row[2].forEach((value, i) => doc.text(fmt(value), 168 + i * 40, y + 11));
      doc.setTextColor(255, 255, 255);
    });
    doc.save("dialectic-spacex-scenario.pdf");
  }

  function fmt(value) {
    const abs = Math.abs(value);
    if (abs >= 100) return (Math.round(value)).toString();
    return (Math.round(value * 10) / 10).toString();
  }

  root.SituationPdf = { download };
})(typeof globalThis !== "undefined" ? globalThis : this);
