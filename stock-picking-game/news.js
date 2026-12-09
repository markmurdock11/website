// The headlines paraphrase reports available before each round began.
const News = {
  2016: {
    AMZN: ['Amazon sold more items on its first Prime Day than on any previous Black Friday.',
      'https://press.aboutamazon.com/2015/7/amazons-first-ever-prime-day-breaks-global-records-sales-exceed-black-friday'],
    DIS: ['The new Star Wars movie just made $1 billion in 12 days. A world record.',
      'https://thewaltdisneycompany.com/news/star-wars-the-force-awakens-crosses-1-billion-at-light-speed/'],
    NFLX: ['Netflix passed 69 million members worldwide in the third quarter.',
      'https://s22.q4cdn.com/959853165/files/doc_financials/quarterly_reports/2015/q3/FINAL_Q3_15_Letter_to_Shareholders_With_Tables_.pdf']
  },
  2017: {
    SBUX: ['Starbucks wants to open 12,000 more coffee shops in five years.',
      'https://investor.starbucks.com/news/financial-releases/news-details/2016/Starbucks-Presents-Its-Five-Year-Plan-for-Strong-Global-Growth-Fueled-by-a-Robust-Pipeline-of-Innovation-at-Biennial-Investor-Conference/default.aspx'],
    AMD: ['In a live demo, the new Ryzen chip kept up with a top Intel chip.',
      'https://ir.amd.com/news-events/press-releases/detail/741/amd-takes-computing-to-a-new-horizon-with-ryzentm-processors'],
    TGT: ['Target’s online sales jumped 26% from a year ago in the third quarter.',
      'https://corporate.target.com/getmedia/ba354fbb-c6c0-46d5-a888-a36f86ec86ba/2016-11-16-Q3-Transcript-TGT.pdf']
  },
  2018: {
    AAPL: ['Apple just launched a $999 iPhone that you unlock with your face.',
      'https://www.apple.com/newsroom/2017/10/iphone-x-available-for-pre-order-on-friday-october-27/'],
    NVDA: ['Nvidia powers the Nintendo Switch. Profit per share just jumped 60% in a year.',
      'https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-third-quarter-fiscal-2018'],
    JPM: ['More than 29 million customers now bank on their phones with Chase.',
      'https://www.jpmorganchase.com/content/dam/jpmc/jpmorgan-chase-and-co/investor-relations/documents/quarterly-earnings/2017/3rd-quarter/3q17-earnings-supplement.pdf']
  },
  2019: {
    TSLA: ['Tesla sped up Model 3 production and earned $312 million in one quarter.',
      'https://ir.tesla.com/_flysystem/s3/sec/000156459018024902/tsla-8k_20181024-gen_0.pdf'],
    MCD: ['Thousands of US restaurants now cook Quarter Pounders with fresh beef.',
      'https://corporate.mcdonalds.com/corpmcd/our-stories/article/fresh_beef.html'],
    AMZN: ['US Prime shoppers got free shipping on a billion items this holiday season.',
      'https://press.aboutamazon.com/2018/12/amazon-customers-made-this-holiday-season-record-breaking-with-more-items-ordered-worldwide-than-ever-before']
  },
  2020: {
    BA: ['Despite the 737 MAX crisis, buyers still had nearly 5,500 planes on order in Q3.',
      'https://boeing.mediaroom.com/2019-10-23-Boeing-Reports-Third-Quarter-Results'],
    V: ['Visa handled 138 billion transactions in its last full year. That’s up 11%.',
      'https://s1.q4cdn.com/050606653/files/doc_financials/2019/q4/Visa-Inc.-Q4-2019-Financial-Results.pdf'],
    PFE: ['Pfizer bought a company with two drugs that work together to fight skin cancer.',
      'https://www.pfizer.com/news/press-release/press-release-detail/pfizer_completes_acquisition_of_array_biopharma']
  },
  "2021": {
    "DIS": [
      "Disney+ already has 86.8 million subscribers, barely a year after launch.",
      "https://investors.thewaltdisneycompany.com/files/doc_events/2020/12/Disney_Investor_Day_2020_transcript.pdf#page=4"
    ],
    "AMZN": [
      "Amazon’s quarterly sales jumped 37% to $96 billion.",
      "https://press.aboutamazon.com/2020/10/amazon-com-announces-third-quarter-results"
    ],
    "PYPL": [
      "PayPal added 15.2 million active accounts in a single quarter.",
      "https://www.sec.gov/Archives/edgar/data/1633917/000163391720000167/q3-20paypalearningsrelea.htm"
    ]
  },
  "2022": {
    "MSFT": [
      "Microsoft’s cloud business grew 36% in a year.",
      "https://www.microsoft.com/en-us/investor/earnings/fy-2022-q1/press-release-webcast"
    ],
    "TSLA": [
      "Tesla delivered more than 240,000 cars in just three months.",
      "https://ir.tesla.com/press-release/tesla-q3-2021-vehicle-production-deliveries"
    ],
    "META": [
      "Facebook is betting so big on the metaverse that it changed its name.",
      "https://about.fb.com/news/2021/10/facebook-company-is-now-meta/"
    ]
  },
  "2023": {
    "NKE": [
      "Nike’s online sales jumped 25% from the same quarter a year ago.",
      "https://investors.nike.com/news-events/press-releases/detail/44/nike-inc-reports-fiscal-2023-second-quarter-results"
    ],
    "SBUX": [
      "Starbucks now has 28.7 million active U.S. rewards members.",
      "https://investor.starbucks.com/news/financial-releases/news-details/2022/Starbucks-Reports-Q4-and-Full-Year-Fiscal-2022-Results/"
    ],
    "PFE": [
      "Pfizer expects about $34 billion in 2022 sales from one vaccine.",
      "https://www.sec.gov/Archives/edgar/data/78003/000007800322000098/pfe-10022022xex99.htm"
    ]
  },
  "2024": {
    "UBER": [
      "Uber just joined the S&P 500. Index funds now own a piece of it.",
      "https://press.spglobal.com/2023-12-01-Uber-Technologies%2C-Jabil-and-Builders-FirstSource-Set-to-Join-S-P-500-Others-to-Join-S-P-MidCap-400-and-S-P-SmallCap-600"
    ],
    "AMD": [
      "Meta is putting AMD’s new AI chips in its data centers.",
      "https://www.amd.com/en/newsroom/press-releases/2023-12-6-amd-showcases-growing-momentum-for-amd-powered-ai-.html"
    ],
    "ADBE": [
      "People have already used Adobe’s Firefly AI over two billion times.",
      "https://news.adobe.com/news/news-details/2023/adobe-announces-all-new-ai-powered-creative-cloud-release"
    ]
  },
  "2025": {
    "AAPL": [
      "On newer iPhones, Siri can now ask ChatGPT for help.",
      "https://www.apple.com/newsroom/2024/12/apple-intelligence-now-features-image-playground-genmoji-and-more/"
    ],
    "AMZN": [
      "Amazon just had its biggest Black Friday and Cyber Monday sale ever.",
      "https://press.aboutamazon.com/2024/12/amazons-record-breaking-black-friday-week-and-cyber-monday-deal-event-was-its-biggest-thanksgiving-holiday-shopping-event-ever"
    ],
    "NFLX": [
      "Netflix estimates 108 million people watched Jake Paul fight Mike Tyson.",
      "https://about.netflix.com/en/news/jake-paul-vs-mike-tyson-over-108-million-live-global-viewers"
    ]
  }
};

