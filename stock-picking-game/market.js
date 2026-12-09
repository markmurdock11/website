// Classic is a lesson in selection bias. The menu was chosen with hindsight.
// The rematch draws from the same data without checking the sign or size of returns.
const Market = (() => {
  const names={AAPL:'Apple',MSFT:'Microsoft',AMZN:'Amazon',GOOGL:'Alphabet',NFLX:'Netflix',
    NVDA:'Nvidia',TSLA:'Tesla',META:'Meta',DIS:'Disney',NKE:'Nike',SBUX:'Starbucks',
    MCD:'McDonald’s',KO:'Coca-Cola',PEP:'PepsiCo',WMT:'Walmart',COST:'Costco',TGT:'Target',
    INTC:'Intel',AMD:'AMD',IBM:'IBM',BA:'Boeing',XOM:'ExxonMobil',JPM:'JPMorgan',V:'Visa',
    MA:'Mastercard',PYPL:'PayPal',ADBE:'Adobe',CRM:'Salesforce',PFE:'Pfizer',JNJ:'Johnson & Johnson',HD:'Home Depot',UBER:'Uber'};
  const symbol=(ticker,year)=>ticker==='META'&&year<=2022?'FB':ticker;
  const start=1000000;
  // Apply published basis points and round each year to the nearest cent.
  const grow=(cents,rate)=>Math.floor((cents*(10000+Math.round(rate*100))+5000)/10000);
  function deck(seed=null) {
    let n=seed>>>0;
    const rand=()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
    return Array.from({length:10},(_,i)=>{
      const year=2016+i, fund=Returns.SPY[year];
      const pool=Object.keys(names).filter(t=>Number.isFinite(Returns[t]?.[year])&&Number.isFinite(Returns[t]?.[year-1]));
      const tickers=seed===null?Object.keys(News[year]):Array.from({length:3},()=>pool.splice(Math.floor(rand()*pool.length),1)[0]);
      const offers=tickers.map(ticker=>{
        const past=Returns[ticker][year-1];
        const [tip,source]=News[year][ticker]||[];
        return {ticker,label:symbol(ticker,year),name:ticker==='META'&&year<2022?'Facebook':names[ticker],
          year,past,tip,source,rate:Returns[ticker][year],trail:Trails[ticker]?.[year-1]};
      });
      return {year,fund,offers,pool};
    });
  }
  function ledger(rounds,picks) {
    let you=start,index=start;
    return picks.map((pick,i)=>{
      const {year,offers,fund}=rounds[i],stock=offers.find(s=>s.ticker===pick);
      if(!stock && pick!=='INDEX')throw Error('Unknown pick');
      const rate=stock?.rate??fund, before=you;
      you=grow(you,rate);index=grow(index,fund);
      return {year,pick,label:stock?.label??'SPY',rate,fund,before,you,index};
    });
  }
  return {deck,ledger,start,grow,names,symbol};
})();
