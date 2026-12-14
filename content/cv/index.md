---
title: "cv"
noTitle: true
showPrintButton: true
---

<style>

html { 
    /* font-size: 55%; */
}

body { 
    max-width: 900px;
}

.cv-entry { margin-bottom: 1em; }
.cv-entry-header {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.2em;
}
.cv-entry-header .role { font-weight: bold; }
.cv-entry-header .date { opacity: 0.65; font-size: 0.9em; }
div.org { font-style: italic; opacity: 0.8; margin: 0; }
.cv-entry p { margin: 0.3em 0 0; font-size: 0.92em; }
.cv-pills { display: flex; flex-wrap: wrap; gap: 0.4em; margin-top: 0.4em; }
.cv-pill {
  font-size: 0.8em;
  border: 1px solid currentColor;
  border-radius: 3px;
  padding: 0.1em 0.5em;
  opacity: 0.65;
}

@media print {
  .cv-print-btn { display: none; }
  nav, footer, .site-header, header { display: none !important; }
  @page { size: A4; margin: 1.5cm 1.7cm; }
  html, html[data-theme="dark"] { color-scheme: light; --font-main: 1.3rem; --font-muted: 1.15rem; }
  main#content { line-height: 1.4; }
  main#content li { margin-bottom: 2px; }
  html, body, main#content { background: #fff !important; }
  body, main#content, main#content * { color: #111 !important; }
  body { max-width: none; margin: 0; padding: 0; }
  main#content a { color: #0b4f8a !important; text-decoration: none; }
  main#content h2 { margin-top: 16px; margin-bottom: 8px; }
  hr { border-color: #bbb; }
  .cv-section h2 { page-break-after: avoid; }
  .cv-entry { page-break-inside: avoid; }
}

h2 {
    margin-top: 30px;
    margin-bottom: 15px;
}

main#content p {
    margin: 0 0 10px 0;
}

</style>

# Rastislav Hronský - CV

Email: [mail@rhronsky.com](mailto:mail@rhronsky.com)

---

<!-- ## Research -->

I am a PhD candidate at TU Eindhoven in the Netherlands, supervised by Emmanuel Keuleers. My PhD research is complete and my thesis is under review by the committee; I expect to defend in spring 2027.

My research focuses on how the language data we sample shapes the models we build and the way we evaluate them: sampling bias in language corpora, evaluation methodology, tokenization and tokenizer evaluation, and language modeling. I have also worked on topic modeling, distributional semantics and psycholinguistics (visual word recognition, pseudocharacter rendering and generation).

The following first-author papers form the basis of my thesis:

<ul>
<li>

**Hronský, R. & Keuleers, E. A.** (2027). Addressing Sample Bias of Language Data in Vocabulary Creation and Evaluation. *Findings of EACL 2027.*

<li>

**Hronský, R. & Keuleers, E. A.** (2024). Tokenization via Language Modeling: The Role of Preceding Text. *CAWL Workshop at LREC-COLING.*

<li>

**Hronský, R. & Keuleers, E. A.** (2023). Role of Context in Unsupervised Sentence Representation Learning: The Case of Dialog Act Modeling. *Findings of EMNLP.*

<li>

**Hronský, R. & Keuleers, E. A.** (2022). Does the Choice of a Segmentation Algorithm Affect the Performance of Text Classifiers? *BNAIC/BeNeLearn.*

<li>

**Hronský, R. & Keuleers, E. A.** (2021). Word Probability Re-Estimation Using Topic Modeling and Lexical Decision Data. *Proceedings of the Annual Meeting of the Cognitive Science Society.*

</ul>

Links to papers and code: [hrasto.github.io/?tag=first-author-publication](https://hrasto.github.io/?tag=first-author-publication)

Other research interests: efficient attention mechanisms, speech processing, machine translation and quality estimation, algorithmic monitoring, and load prediction in energy grids.

## Work Experience

<div class="cv-entry">
<div class="cv-entry-header"><span class="role">Thesis Completion & Independent Research</span><span class="date">Jul 2025 – present</span></div>
<p>Wrote and submitted my PhD thesis. Completed the paper on sample bias in vocabulary creation and evaluation (<em>Findings of EACL 2027</em>). This period also included travel and an international move.</p>
</div>

<div class="cv-entry">
<div class="cv-entry-header"><span class="role">Lecturer</span><span class="date">Jul 2024 – Jul 2025</span></div>
<div class='org'>Tilburg University, Dept. of Cognitive Science and AI, Tilburg, NL · Part-time, on-site</div>
<p>
Taught two courses: Deep Learning (MSc Data Science & Society) and Data Structures & Algorithms (BSc Cognitive Science & AI), covering lectures, practicals, assignment design and grading. Supervised 7 MSc thesis projects in Data Science & Society.</p>
</div>

<div class="cv-entry">
<div class="cv-entry-header"><span class="role">PhD Student</span><span class="date">Jun 2020 – Jun 2024 (funded period)</span></div>
<div class="org">Jheronimus Academy of Data Science (JADS), 's-Hertogenbosch, NL · Full-time</div>
<p>
Research at the intersection of NLP and psycholinguistics. Trained and evaluated neural LMs (Transformers, LSTMs, CNNs) and classical LMs (LDA, word2vec, LSA, n-grams) for text generation and word & sentence representation, using PyTorch, Keras, Hugging Face, scikit-learn and Gensim. Designed and deployed BERT-based text classification models for KPN (customer contact analytics). 5 peer-reviewed publications.</p>
<!-- <div class="cv-pills"><span class="cv-pill">PyTorch</span><span class="cv-pill">HuggingFace</span><span class="cv-pill">NLP</span><span class="cv-pill">LDA</span><span class="cv-pill">Transformers</span></div> -->
</div>

<div class="cv-entry">
<div class="cv-entry-header"><span class="role">Teaching Assistant</span><span class="date">Aug 2019 – Jan 2020</span></div>
<div class="org">Tilburg University, Tilburg, NL</div>
<p>Courses: Data Mining for Business & Governance, Machine Learning.</p>
</div>

<div class="cv-entry">
<div class="cv-entry-header"><span class="role">Research Intern</span><span class="date">Apr 2018 – Jul 2018</span></div>
<div class="org">VRVis GmbH, Vienna, AT · Visual Analytics Group</div>
<p>Implemented t-SNE and DTW distance measures in the Visplore visual analytics system. Developed components for a recurrent pattern (motif) analysis dashboard for time-series data. C++.</p>
</div>

<div class="cv-entry">
<div class="cv-entry-header"><span class="role">Back-end & Mobile Developer</span><span class="date">Feb 2017 – Jul 2018</span></div>
<div class="org">Enterango GmbH, AT · Part-time</div>
<p>Back-end development with Symfony (PHP, MySQL); Ionic mobile app development.</p>
</div>

<div class="cv-entry">
<div class="cv-entry-header"><span class="role">Software Developer Intern</span><span class="date">Jul 2016</span></div>
<div class="org">Siemens, Vienna, AT</div>
<p>Built a server-side data visualization dashboard for the Energy Management department. LAMP stack, ChartJS.</p>
</div>

<div class="cv-entry">
<div class="cv-entry-header"><span class="role">Junior Web Developer</span><span class="date">Dec 2014 – May 2016</span></div>
<div class="org">JSWorks, Stupava, SK</div>
<p>Front-end implementations (HTML, CSS, JS, Google Maps API), PHP programming.</p>
</div>

## Education

<div class="cv-entry">
<div class="cv-entry-header"><span class="role">PhD</span><span class="date">2020 – 2027 (expected)</span></div>
<div class='org'>Jheronimus Academy of Data Science / TU Eindhoven, NL</div>
<p>
Thesis: <em>Between Digital Text and Language Model: Role of Context in Language Sampling, Segmentation, and Representation</em>. <a href="/thesis-summary.pdf">Thesis summary.</a> Supervised by Emmanuel Keuleers.</p>
</div>

<div class="cv-entry">
<div class="cv-entry-header"><span class="role">MSc, Cognitive Science and Artificial Intelligence</span><span class="date">2019 – 2020</span></div>
<div class="org">Tilburg University, NL</div>
</div>

<div class="cv-entry">
<div class="cv-entry-header"><span class="role">BSc, Computer Science (Scientific Computing)</span><span class="date">2015 – 2018</span></div>
<div class="org">University of Vienna, AT</div>
</div>

## Skills

Python · pandas · NumPy · matplotlib · R · Statistical modeling · PyTorch · Hugging Face Transformers · scikit-learn · Keras · Gensim · Git · C# · C++ · SQL · Academic writing

## Languages

Slovak (native) · English (fluent) · German (fluent) · Dutch (elementary) · Chinese (elementary)
