import './Scorecard.css';

function Scorecard({ results }) {
  if (!results || !results.results || results.results.length === 0) {
    return <div>No results</div>;
  }

  const winnerVotes = results.isComplete
    ? Math.max(...results.results.map((candidate) => parseInt(candidate.votes, 10)))
    : null;

  let scores = [];
  for (let i = 0; i < results.results.length; i++) {
    const candidateResults = results.results[i]
    const isWinner = results.isComplete && parseInt(candidateResults.votes, 10) === winnerVotes;
    scores.push(
      <tr key={i} className={isWinner ? 'Scorecard-winner-row' : ''}>
        <td>{candidateResults.party}</td>
        <td>{candidateResults.candidateName}</td>
        <td>{candidateResults.votes}</td>
      </tr>
    )
  }

  return (
    <div className="Scorecard">
        <table className="Scorecard-table">
          <thead>
            <tr>
              <th>Party</th>
              <th>Candidate</th>
              <th>Votes</th>
            </tr>
          </thead>
          <tbody>
            {scores}
          </tbody>
        </table>
    </div>
  );
}

export default Scorecard;
