---
layout: page
title: Proiecte
permalink: /proiecte/
wide: true
subtitle: Portofoliul nostru de proiecte
description: "Portofoliu de peste 1000 proiecte de mediu: energie regenerabilă, infrastructură, industrie, dezvoltare urbană, arii protejate, cercetare biodiversitate."
keywords: "proiecte energie regenerabilă, studii impact eoliene, fotovoltaice, proiecte infrastructură, arii protejate Natura 2000, cercetare biodiversitate"
---

<div class="proiecte-intro">
  <p>Explorați proiectele noastre curente și descoperiți portofoliul nostru vast de realizări în domeniul consultanței de mediu, dezvoltare durabilă și protecție a biodiversității.</p>
</div>

## Proiecte curente

{% include project-rows.html %}

## Portofoliu reprezentativ

<p>De-a lungul anilor, am colaborat cu numeroși clienți din sectorul public și privat pentru realizarea de studii de mediu și documentații tehnice. Cu un portofoliu de <strong>peste 1000 de proiecte reglementate pe linie de mediu</strong>, ne mândrim cu realizări în diverse domenii.</p>

{% assign portfolio = site.proiecte | where_exp: "item", "item.status == nil or item.status == ''" | sort: 'category' %}
<ul class="domains">{% for p in portfolio %}<li><h3><a href="{{ p.url | relative_url }}">{{ p.title }}</a></h3><p>{{ p.excerpt | strip_html }}</p></li>{% endfor %}</ul>

## Consultări publice

Pentru fiecare proiect major, organizăm consultări publice conform legislației în vigoare. Verificați secțiunea [Anunțuri](/anunturi/) pentru detalii despre consultările în desfășurare.

Pentru întrebări sau solicitări de informații despre proiectele noastre, [contactați-ne](/contact/).
