
import { Project, TeamMember, Service } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'nordic-silence',
    title: 'Nordic Silence',
    location: 'Oslo, Norway',
    category: 'Interior',
    year: '2023',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD7ag5AfutVyRuWqB0i343BKCN46C_ilmKNtzaazgAzsN6gamDjDWzkIW95_EJTwYfy3y4DTwrlMIRcZ66A5ekeKzqDMHl3apbibG5Y0eq6NtGK--WYTDuuaG2597VtHgSeztwP_YRUHGaEXqYFAdq4s4TkHMDnWD5xY51vCdnEya7GjE6HCadKZM8btFPVKdkWAGWK-5LRjJSa1xG-_BoL-pA8BxF5NMJtgF2Xc78EhW7f6kLnzVGUmW6raOZV1tMrOe_HcbTXJEI',
    isFeatured: true,
    client: 'Nordic Dev',
    description: 'This project focuses on the interaction between natural light and raw materials. Our goal was to capture the serene atmosphere of the Nordic landscape while highlighting modern architectural lines.',
    tech: ['3D Rendering', 'Interior Design', 'Lighting Study'],
    gallery: [
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDvDWbaCPEnQ-_HatyFoI-vjAE-wGk9EO_TqHyKSRNc7OVEP3VmVU70VbU5P02WR-cbCdwdmZbe3_k4ei-CTSM8BN1oyqZmhrVNpv0if-dWfQaRazJhxgSMsTmyv1iZdMzVhJHfhTrJGztfFccWGfuFBMV04TMBZimN_2Oiy9qsz7p4THjlWhyjIvzZxf8qomZPT7qXQPaBEHp2AdgMyUMneNW64S43JqDwpWPJqK-NOD6cZbat1p6TFdkOcL6zdJsbMYn-rl6GGFI'
    ]
  },
  {
    id: 'vertex-tower',
    title: 'Vertex Tower',
    location: 'New York, USA',
    category: 'Commercial',
    year: '2023',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC68QiXIFXzZPexp1oxJppt3wqMpQXBVKPaQLi-BMBuKIwQF63JbRI98q6Ek9Vfrexsf5PbXcriBdUryiK29YKC_5YVTu7s4iUUB-zI3cSRgTjnlKK1hKs--GLTFP5Uh5zj3rlofdnnofEIpaBH6Q3nTpJUqohvDu1P27Fq3rNgnbzMCcECFovQRRrvlWeu4a0VNJADqjO3BJ-cWyYJPLR14hyShXjNYKQT9rIygc-Kx-BPha2s-3UZyqUB3B8XhHwQGsN2B0tSX4s',
    isFeatured: true,
    client: 'Skylines Ltd',
    description: 'A futuristic skyscraper rendering with clouds reflection, located in the heart of Manhattan.',
    tech: ['High-end Visualization', 'Aerial Shot', 'VFX'],
  },
  {
    id: 'nordic-cabin',
    title: 'Nordic Cabin',
    location: 'Lofoten, Norway',
    category: 'Residential',
    year: '2022',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAt_ae3JmWT60Jdrk7st3uJSVMv0_Kad8o0DVkUhzKAiiMCtjWMZkBdyehTUlllfzg3cIPT20NLc-IsWQ5beYuNCd8GaLR4PzHh91N5KGyVG5ARmvSSJrWHK1-ubpTRKS56HdLLdMwBTKUIhxlNASImgQ-BcQUsIlIvh1Da9aFer0M-sc-J7Z0V7hEsoiJRenuy9eXy-EBqPDAthWDW1EpTYc0-9XaZZDxrL38RAweHe6RsQCEI7OwlVdT7Ve0Ncu4clNU5Mv3KExY',
  },
  {
    id: 'dubai-harbour',
    title: 'Dubai Harbour',
    location: 'Dubai, UAE',
    category: 'Urban Planning',
    year: '2024',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUQhHYRsdqBMbhd0Vq_ldjrBi45ZPlZlixnKTdIaiWCC7bmdtnZABDDOPYH2UxNHzf7QMxOJFZUWGOSGN8ftFewg3dyS4TVsAn_TyC5kS2eB3yP8bVx8T7SprH9wD3aqYTfXTaTO444ozZHQ3pO43IuAxG4M-sxmuGgDM3Fm1o0hMO75UcO7CVRy1GuxdtUZJNfFcSDK9jtFZBfCdQZT6NTDK6HAENzv92zWVDnH6evhKq7hWZbSp35EYR1V8zBwAhlPfmMMpnB0c',
  },
  {
    id: 'kyoto-house',
    title: 'Kyoto House',
    location: 'Kyoto, Japan',
    category: 'Interior',
    year: '2023',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUXf8XNi_RbjbxNx9W-LF0EoA19kyeBY3dBITOft8DsUGINDRpeOm6fl2j1YMYfiLbGHnIGx7sy6cP1wElw7V74PxIHYrUglQUzKyJemGKAtWwYvNhG4Pqk5E713eA6J0RZYq9yXL7cXzBjBjsS_n6l2RlXYXVw9aoWa4cPd3q5u3mk-6lUgRJhjR-vkLPbJZOU6kgS52O5kzGAAQfKYkOd7QAPGECInUU88UgXgsTPLnFR5LMRcZZzGlkVcoWAkKTmMRF_id9rq0',
  },
  {
    id: 'the-prism',
    title: 'The Prism',
    location: 'Berlin, Germany',
    category: 'Cultural',
    year: '2023',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuClB95NEyGpLjAdO4O527PJSY4CCvNCJBQffTpzG5epfmbP7or7KmsPnKwjed12GgYvgAr875e8q1fyBQ2KJ88OuASjcI74cyiqZNzYPwnguehde5xpttsEwQ0nYnvqP9sAV_CgURn17WnafpFfdLuDdLeAqU3phOL0rbl9ef8AT8JMN9A8HDdp5Vf24yz3kx_JEP9TmN6uSHx3_MOOiDEjq0LV_gsa1HSK0OVZzUjfGpEfpAuFMMk-TCiJzgPV3hq0LO3ECnbfr_c',
  },
  {
    id: 'urban-oasis',
    title: 'Urban Oasis',
    location: 'Singapore',
    category: 'Urban Planning',
    year: '2023',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5rk1bTjpmLV5xRKaqU4KQqeDs1LMg56rjQ-10jUbM7XRDmWBlyDggYJhA0_e9xn2eHE1W5uBG339uUozd_ef3huBb3-fsECZ_uILOLX1zIvYYf5tdVl62xZaLO7Yz6PJ-7RHCAssslLubs2pVFyuvbDRrlhm0Nczg7kfuBhyHDQCahUVunmDybhCWuCctK_VJgrMf0hS56fi_F84CFabPG7gUEv5WRlQ7MyrAbQbLiR4t3wi-FiT7qZl5evrM9RtZucekLYKES20',
  }
];

export const TEAM: TeamMember[] = [
  {
    id: 'alex-morgan',
    name: 'Alex Morgan',
    role: 'Director Creativo',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA8wKfQqh3109S31XOEGwfEMnrQ6xe5wbqul8MTODz_HG2PDhnpB7nitVHGzGXjez4LR028fy99fVMoP2pFh7LQccSmCNZ_-W0p8Lw_8cKY-SutQKWnNJoC7aJfptAk_WGPodG8-_5q0Qusff-7Y3kfZkIeqxQ8v49n6hSBD_yWOF9tO4JjrsgZHFlVkMrlyre84SbiTF5bMaINtqdmcMedUSIUY428E1SSdcUYZt6SWw1a5vM4c8L5oW5_EG-UndYcHNL4YFAJSOA'
  },
  {
    id: 'sofia-chen',
    name: 'Sofia Chen',
    role: 'Lead 3D Artist',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5eCNkcnbwlv0DEJIVhPQKaEqKF6LUQg0GjKIeFefAGQbMimpBmbyxduPScpqRW-AgJyfCls7BzsUlB5w3HPGBqzS7QyDx1TGQzo4GraNdQIMpBcrDlrTGGmZmzwSCAUzHOI5mfl76plvY41HrZwo1kiOCZf3qYOHK904rMYFK0otdpJJajtbp7Hh7CBUv6p_LeK-f01V_m54fmFUpjTwgG6O1Aucg1RtYhr6RdtVdkQeJ3fI2D9aZ4_K_Ua6EDI4avm6_9iaBBqU'
  },
  {
    id: 'marcus-cole',
    name: 'Marcus Cole',
    role: 'Fotografía',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmHC6KZKWlFBZ9267MlZ8reBr8YYQ-eavV4RJ37a-GY1BPmy0uaKwcS3rQeuv7jCg6rx1OxhXMj_VFyEzWuoQP-0iCTfVtP5545_vl5MkSuMbKceilq6d-3SMjM5ZHBtEiKuRwEX03vlSLkXtD5e9YS_OrC8wkaPH3rN689RhS4nFggH2IFRrLSE3i2IUMoEcaZ18TLQAB_kpoh6_ORQytRU-DX9yBt_DXNPIzyn0XxYtAOz6-UGh9hoe-Dbs0ucYUYGOgSi-bxo0'
  }
];

export const SERVICES: Service[] = [
  {
    id: 'render-3d',
    title: 'Renderizado 3D',
    description: 'Realismo fotográfico, iluminación atmosférica y texturas de alta fidelidad para exteriores e interiores.',
    icon: 'view_in_ar',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAAjlnDt8HZzzXj2h9NmvDE_9pGzmc8OXd-p7qFy-swEI6lFwd_D3AraK_PPVw7VOm9qJDAIdjDL-bVGQJacLlXoEIaq3UbNsBD5hs0iazZiyT93afPt_S9So9UNhkAjURK_213Hzmc2s9kb21hxbJCQGojDnSkXys2TydV6nGCSX9IiFOUx51SFIKbuNGu0YVdCbyh-GiuGCJvh6J7fQdfWMJLVyMJTx7ajBNnk9y2s3l2CjA9KHDlMM2A1DrBb9eqzJXfENmT8WQ'
  },
  {
    id: 'anim-3d',
    title: 'Animación 3D',
    description: 'Narrativa visual cinematográfica. Movimientos de cámara que cuentan la historia del espacio.',
    icon: 'movie',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_EP83YDvslcTyaLroWqrlmpR7_8Pso1tgU-rwxJhINMEYNQP4LO0WQl1f2k1FCKC0ODE7boGCXEhAf2Vmiwdoxa2jXTPmGY2w8Cnc4imqa6r9Rh851s6ATdhrWCxBxTS4rNDlFqfRHoObzvXoLgoqGCW6bO0KDE6MNc9Df0mtj6DRY3saq-W2pipP2M86LoVliY8Acd-b3EzRlx3D4qZxXYZ9OmIqIloXa63S9okodtHFp9g8YJSkS2H5RA-vNLiMt_Aet3r8kHI'
  },
  {
    id: 'rv',
    title: 'Realidad Virtual',
    description: 'Recorridos interactivos y experiencias inmersivas 360° para pre-visualización de ventas.',
    icon: 'vr180_create2d',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvuoc4K2p9-10La3aXwdyray0-g3qXyW7zP_W9lo47TcYuKnfSCJLx3GwkRHReie_JmRarsfCsb2-TzSyYg50cmFynANsHHv5Yre0m76dxHdwLOTA4u7q9wkJ2SPCHEIMqBrpqiwsihTsqPy9BJz2P4xBzQKHaGzC8PlrSTtlY8VRQkskSEddJwl9SXKInkFslZ8DWfDRXQdJFbo9DEGTMxX3PwpA6B7ctAJcQCoh1fbfMUTvDTHKHQ4HNjsCGw77Bbbp6-CHlZFk'
  }
];
