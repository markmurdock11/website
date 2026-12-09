// The headlines paraphrase reports available before each round began.
const News = {
  2016: {
    AMZN: ['Prime Day broke Amazon’s Black Friday record for units sold.',
      'https://press.aboutamazon.com/2015/7/amazons-first-ever-prime-day-breaks-global-records-sales-exceed-black-friday'],
    DIS: ['Star Wars hit $1 billion in a record 12 days.',
      'https://thewaltdisneycompany.com/news/star-wars-the-force-awakens-crosses-1-billion-at-light-speed/'],
    NFLX: ['Netflix now has over 69 million members.',
      'https://s22.q4cdn.com/959853165/files/doc_financials/quarterly_reports/2015/q3/FINAL_Q3_15_Letter_to_Shareholders_With_Tables_.pdf']
  },
  2017: {
    SBUX: ['Starbucks wants 12,000 new stores in five years.',
      'https://investor.starbucks.com/news/financial-releases/news-details/2016/Starbucks-Presents-Its-Five-Year-Plan-for-Strong-Global-Growth-Fueled-by-a-Robust-Pipeline-of-Innovation-at-Biennial-Investor-Conference/default.aspx'],
    AMD: ['Ryzen kept pace with a top Intel chip in a live demo.',
      'https://ir.amd.com/news-events/press-releases/detail/741/amd-takes-computing-to-a-new-horizon-with-ryzentm-processors'],
    TGT: ['Target’s Q3 online sales jumped 26% from a year ago.',
      'https://corporate.target.com/getmedia/ba354fbb-c6c0-46d5-a888-a36f86ec86ba/2016-11-16-Q3-Transcript-TGT.pdf']
  },
  2018: {
    AAPL: ['You can unlock the new $999 iPhone with your face.',
      'https://www.apple.com/newsroom/2017/10/iphone-x-available-for-pre-order-on-friday-october-27/'],
    NVDA: ['Nvidia’s earnings per share jumped 60% in a year.',
      'https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-third-quarter-fiscal-2018'],
    JPM: ['Over 29 million Chase customers bank on their phones.',
      'https://www.jpmorganchase.com/content/dam/jpmc/jpmorgan-chase-and-co/investor-relations/documents/quarterly-earnings/2017/3rd-quarter/3q17-earnings-supplement.pdf']
  },
  2019: {
    TSLA: ['Tesla made $312 million in a single quarter.',
      'https://ir.tesla.com/_flysystem/s3/sec/000156459018024902/tsla-8k_20181024-gen_0.pdf'],
    MCD: ['Thousands of US stores now make Quarter Pounders with fresh beef.',
      'https://corporate.mcdonalds.com/corpmcd/our-stories/article/fresh_beef.html'],
    AMZN: ['US Prime members got free shipping on a billion holiday items.',
      'https://press.aboutamazon.com/2018/12/amazon-customers-made-this-holiday-season-record-breaking-with-more-items-ordered-worldwide-than-ever-before']
  },
  2020: {
    BA: ['Boeing still had nearly 5,500 planes on order in Q3.',
      'https://boeing.mediaroom.com/2019-10-23-Boeing-Reports-Third-Quarter-Results'],
    V: ['Visa handled 138 billion transactions last year, up 11%.',
      'https://s1.q4cdn.com/050606653/files/doc_financials/2019/q4/Visa-Inc.-Q4-2019-Financial-Results.pdf'],
    PFE: ['Pfizer bought a company with two skin cancer drugs.',
      'https://www.pfizer.com/news/press-release/press-release-detail/pfizer_completes_acquisition_of_array_biopharma']
  },
  "2021": {
    "DIS": [
      "A year in, Disney+ already has 86.8 million subscribers.",
      "https://investors.thewaltdisneycompany.com/files/doc_events/2020/12/Disney_Investor_Day_2020_transcript.pdf#page=4"
    ],
    "AMZN": [
      "Amazon’s quarterly sales jumped 37% to $96 billion.",
      "https://press.aboutamazon.com/2020/10/amazon-com-announces-third-quarter-results"
    ],
    "PYPL": [
      "PayPal added 15.2 million active accounts in one quarter.",
      "https://www.sec.gov/Archives/edgar/data/1633917/000163391720000167/q3-20paypalearningsrelea.htm"
    ]
  },
  "2022": {
    "MSFT": [
      "Microsoft’s cloud business grew 36% in a year.",
      "https://www.microsoft.com/en-us/investor/earnings/fy-2022-q1/press-release-webcast"
    ],
    "TSLA": [
      "Tesla delivered over 240,000 cars in three months.",
      "https://ir.tesla.com/press-release/tesla-q3-2021-vehicle-production-deliveries"
    ],
    "META": [
      "Facebook renamed itself Meta to bet on the metaverse.",
      "https://about.fb.com/news/2021/10/facebook-company-is-now-meta/"
    ]
  },
  "2023": {
    "NKE": [
      "Nike’s quarterly online sales rose 25% from a year ago.",
      "https://investors.nike.com/news-events/press-releases/detail/44/nike-inc-reports-fiscal-2023-second-quarter-results"
    ],
    "SBUX": [
      "Starbucks has 28.7 million active US rewards members.",
      "https://investor.starbucks.com/news/financial-releases/news-details/2022/Starbucks-Reports-Q4-and-Full-Year-Fiscal-2022-Results/"
    ],
    "PFE": [
      "Pfizer expects about $34B in 2022 sales from one vaccine.",
      "https://www.sec.gov/Archives/edgar/data/78003/000007800322000098/pfe-10022022xex99.htm"
    ]
  },
  "2024": {
    "UBER": [
      "Uber just joined the S&P 500. Index funds own it now.",
      "https://press.spglobal.com/2023-12-01-Uber-Technologies%2C-Jabil-and-Builders-FirstSource-Set-to-Join-S-P-500-Others-to-Join-S-P-MidCap-400-and-S-P-SmallCap-600"
    ],
    "AMD": [
      "Meta is putting AMD’s AI chips in its data centers.",
      "https://www.amd.com/en/newsroom/press-releases/2023-12-6-amd-showcases-growing-momentum-for-amd-powered-ai-.html"
    ],
    "ADBE": [
      "People have used Adobe’s Firefly AI over two billion times.",
      "https://news.adobe.com/news/news-details/2023/adobe-announces-all-new-ai-powered-creative-cloud-release"
    ]
  },
  "2025": {
    "AAPL": [
      "Siri can now ask ChatGPT for help on newer iPhones.",
      "https://www.apple.com/newsroom/2024/12/apple-intelligence-now-features-image-playground-genmoji-and-more/"
    ],
    "AMZN": [
      "Amazon just had its biggest Black Friday–Cyber Monday sale.",
      "https://press.aboutamazon.com/2024/12/amazons-record-breaking-black-friday-week-and-cyber-monday-deal-event-was-its-biggest-thanksgiving-holiday-shopping-event-ever"
    ],
    "NFLX": [
      "Netflix puts the Paul–Tyson audience at 108 million.",
      "https://about.netflix.com/en/news/jake-paul-vs-mike-tyson-over-108-million-live-global-viewers"
    ]
  }
};

