export const categories = [
  "Todos",
  "Rejas y Aberturas",
  "Portones",
  "Escaleras y Barandas",
  "Estructuras Metálicas",
  "Muebles y Decoración",
] as const;

export type Category = (typeof categories)[number];

export const services = [
  { title: "Rejas y Aberturas", icon: "Grid3X3", description: "Seguridad a medida con terminaciones sólidas y cuidadas." },
  { title: "Portones", icon: "DoorOpen", description: "Portones manuales y automatizados para cada espacio." },
  { title: "Escaleras y Barandas", icon: "ChartNoAxesColumnIncreasing", description: "Diseño, estructura y seguridad en perfecta armonía." },
  { title: "Estructuras Metálicas", icon: "Warehouse", description: "Soluciones resistentes para obras residenciales y comerciales." },
  { title: "Muebles y Decoración", icon: "Armchair", description: "Piezas únicas que combinan hierro, madera y personalidad." },
] as const;

export const trabajos = [
  { title: "Portón Corredizo Industrial", category: "Portones", location: "Córdoba Capital", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCl_A54fBSAbydYGFaDb5dQQeKlbjCexImzjGTF5kWS6Dbx5cIFpIDaUNrAp_4QSOwAKKRq41RRj1U7aTXS8BsMooJIhF2vZp9CdV_3lkzseX5gDJCMhv2NVCHrATQ5y4qgrpYU4IPVE-G--xUxlVqusgG3v6ihYpQHISNSZwb6-iotvFzLWe4aqPVCCHhUaMI8GoR4VgqYe53ol_fCO6beIXBmVWDw4evB-RokLBTxiMe0-VNUXx3tIw" },
  { title: "Escalera Flotante Acero y Madera", category: "Escaleras y Barandas", location: "Villa Allende", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_7Qpn1iQkPRP9xa10IB-onPN8g5kzIbuBmdheL4gA_swmtVkJlC1chXErPmjEpOPZTLqg4CcWmfD2AAHHm8WZuPivOC16PTD_I-AJa3xcvnmViZAFJC85mUs9aoyZ90NFDVl73rM1PH7Gbg36alDjJjz0aNPO2wU3I4_kz43UxK_ZoLf2NztGumOWIuzEl34dZEg-QAUy9sl-pp1eFr1A8A1kwBIq_v1ADOtBWI5dZ7kh0f-Iu9JPIQ" },
  { title: "Rejas de Seguridad Modernas", category: "Rejas y Aberturas", location: "Córdoba Capital", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB5Mahb7IRUcMSy6_fj4Kz-y0Qe-b301jFZBuNlppbSxwoY6yoVyMUb5fJ6Dtxl-Ijlo0vUvswG8_LG-esqcyMNax3LddMQ0FCAy-AmVamQhv_cJzROwNrBoRMduXkYVu3T0j5tmDGUrt9gG7-HbiYx3Kfs9sTV49OXTGSsjrkaaAEfKz9FN8JcJddBUC4nsNc6_prYrwX27PaVPstAlPVo52_BbxYmus3BRcu2C9nxcruWXamQba157A" },
  { title: "Mesa Comedor Industrial", category: "Muebles y Decoración", location: "Nueva Córdoba", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA6RMw1hVIaa2t4znJfCYlo4iAve553GwHvjBn4I2-vMKY2HEWdi17zOAjwGgE0iuUztz9bvqYLGmu1Gk_8lUjZc9jKoZD831pO71IbG7jnYpClwE1Gn5F0ZbN1zlVw_T0VCYLCUsM7A6WYdZi-uDpbAR0ow3qfF1De22mxYZ0Mn44Gy9hAjFjxzeMY6ySEj_Fb9Kk_eS6R-jWEgIYQDmRd-SY2y_XV4D1QlEOUrKSyAVgYv5J1y1dSXw" },
  { title: "Pérgola de Acero Pesado", category: "Estructuras Metálicas", location: "Mendiolaza", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDHmfXw8hQoILxQ3le9yyJGWTkr8ws2k0lqHVrji0cvRgHBZgDC4-9Iq3d4KF3frswv54z8lZ2aNr1IETgyZR6amegJ7YOpBq5TiAi-0XKuxtup_bhfqpLpWaPG9ozCN_syKMc5wFP6oCDMCalGwKMQfTLfQgzZCN5COseNhm1Z8uavJqskd-KaNgCps1NlJDFXdf6-wuCqHWmpqBy1yWtVGAv9Z7RkXx1Cs3JA3rH763cs6dUpRK9AuA" },
] as const;

export const heroImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuCILygjkpIEsFVO3cbbWMZJGEE7GEkvMg_31VaileIq2f5MORaS9ouxiVtbn3VVJzx0m1Y4kjsC3dROHXzZC0rCzZ7TffVTOc6iGsj3loLgwK6hdIyD7_t_tV8aigwwi6djfVtLdEMPKAseuFMRtTyb-HN9PlO4lgw6iJgBlv7olx_gyMvqxPdaQ-xAv-fiZLTnF6Eky9b_d7pG89-wRvt_lQAVdA1rwF8YTJuE7jXFdYgFPFPvnIhp0Q";
