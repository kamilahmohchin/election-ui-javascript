import { fetchResultData, fetchCandidateData } from '../fakeAPI'; // Let's imagine this is an external service that we are calling via https

async function fetchResults() {
  const results = await fetchResultData();
  const candidateData = fetchCandidateData();


  let candidateNameIdMap = {} // {1: 'Baldrick', 2: 'Lord Buckethead', 3: 'Count Binface'}
  candidateData.forEach((candidate) => {
    candidateNameIdMap[candidate.id] = candidate.name 
  })

  

  const candidateNameAndResults = results.results.map((candidateResult) => {

    return {...candidateResult, candidateName: candidateNameIdMap[candidateResult.candidateId]} 
 //  {party: 'Tiger Party', candidateId: 3, votes: 10100, candidateName: 'Count Binface' isWinner: false}
  })




  return {...results, results: candidateNameAndResults};
}


export default fetchResults;


// is complete, calculation 