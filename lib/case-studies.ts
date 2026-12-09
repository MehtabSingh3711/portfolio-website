type Study = {
  question: string
  context: string
  diagram: string
  diagramSummary: string
  decisions: { title: string; body: string }[]
  evidence: {
    title: string
    description: string
    columns: [string, string, string]
    rows: [string, string, string][]
    takeaway: string
  }
}

export const caseStudies = {
  'cross-chain-crypto-risk': {
    question: 'If an analyst can review only 100 wallets, which 100 should they see?',
    context: 'In a test with 200 known phishing wallets among 10,200 addresses, a model can rank most pairs correctly and still fill the review queue with false leads. I trained a relational graph convolutional network (RGCN) for Ethereum and compared ten models across 708 MLflow runs. The practical question was how much of the known risk an analyst could find within a fixed review budget.',
    diagram: `Ethereum transfers       TRON transfers
         |                     |
         +----------+----------+
                    v
         Shared transfer schema
                    |
           Wallet graph features
                    |
         +----------+----------+
         v                     v
  Ethereum RGCN            TRON rules
         |                     |
         +----------+----------+
                    v
          Ranked wallet exports
                    |
          Bridge evidence check
                    |
                    v
          Accepted links only`,
    diagramSummary: 'Both chains share a transfer format. Ethereum uses a graph model and TRON uses rules. A separate linker accepts cross-chain connections only when bridge evidence supports them.',
    decisions: [
      {
        title: 'Keep the scoring methods chain-specific',
        body: 'A shared transfer record lets the team build comparable wallet features. The Ethereum model uses observed relationships between wallets. TRON has a separate rule set, so its scores can be traced to the evidence available on that chain.',
      },
      {
        title: 'Choose the metric around the review queue',
        body: 'In the ten-model comparison, GraphSAGE led ROC AUC at 0.8881, XGBoost led average precision at 0.5410, and logistic regression put 77 known phishing wallets in the first 100. That last measure answers the analyst’s question most directly.',
      },
      {
        title: 'Require evidence for a cross-chain match',
        body: 'The real-data run found three verified public bridge links. None involved a flagged wallet, so the linker exported zero matches. Synthetic examples exercise the acceptance rules when a verified link does exist.',
      },
    ],
    evidence: {
      title: 'The cost of a larger queue',
      description: 'A separate run held the Ethereum RGCN fixed and varied the number of wallets reviewed. Precision measures the share of the queue labeled as phishing. Recall measures the share of all 200 labeled phishing wallets recovered.',
      columns: ['Reviewed', 'Precision', 'Recall'],
      rows: [['20', '80.0%', '8.0%'], ['100', '70.0%', '35.0%'], ['500', '23.4%', '58.5%'], ['2,180', '7.3%', '80.0%']],
      takeaway: 'Expanding the queue from 100 to 500 captured 47 additional labeled wallets at the cost of 400 more reviews. Unflagged wallets served as proxy negatives, so these figures describe the retrospective test cohort.',
    },
  },
  'nyaya-ai': {
    question: 'Can a reader trace each contract finding back to the law?',
    context: 'A reader reviewing a contract has two tasks. They need to locate the clause that deserves attention and inspect the source behind the finding. During my AI/ML internship at Futurense Technologies, I built Nyaya AI to support both tasks through a clause scanner and a question-answering interface.',
    diagram: `Contract scan              Legal query
      |                          |
      v                          |
Extract clauses                  |
      |                          |
      +------------+-------------+
                   v
       FastAPI + BGE-M3 encoding
                   |
       Qdrant hybrid retrieval
                   |
         Cross-encoder rerank
                   |
          Enough evidence?
            |           |
           yes          no
            |           |
            v           v
      LLM cascade    Withhold answer
            |
            v
   Cited result streamed to Next.js`,
    diagramSummary: 'Contract clauses and chat questions pass through hybrid retrieval and reranking. The evidence check can withhold an answer. Supported results stream to the reader with citations.',
    decisions: [
      {
        title: 'Retrieve exact terms and related concepts',
        body: 'I indexed 33,603 statutory sections across 1,021 Indian Acts in Qdrant. BGE-M3 encodes a query as both sparse lexical weights and a dense vector. The first can pick up specific wording, while the second can retrieve a relevant provision even when the contract uses different language.',
      },
      {
        title: 'Rerank before generating a response',
        body: 'A cross-encoder reads each candidate alongside the query. If the retrieved material provides insufficient support, the system withholds the answer. For supported requests, a fallback chain can move from Groq to Gemini and then OpenRouter if a provider is unavailable.',
      },
      {
        title: 'Show findings as they arrive',
        body: 'FastAPI streams results to the Next.js interface at clause level. This lets a reviewer inspect a flagged passage and its cited provision while the remaining clauses are still being processed.',
      },
    ],
    evidence: {
      title: 'What the evaluation measured',
      description: 'The evaluation separates retrieval quality, clause extraction, and processing time. Each metric describes a different stage of the review.',
      columns: ['Measure', 'Result', 'Test scope'],
      rows: [['Citation precision', '95.8%', 'Act and section match'], ['Extraction F1', '92.4%', 'Clause boundaries and classes'], ['Mean scan time', '~2.1 s', 'Per clause, Groq and dual GPUs']],
      takeaway: 'The benchmark checked citation details against reference answers. A reviewer can inspect the underlying provision directly in the interface to assess how it applies to a particular clause.',
    },
  },
  poetrydna: {
    question: 'What makes a stanza sound like a particular poet?',
    context: 'A poem can share its subject with one writer while its rhythm and vocabulary resemble another. PoetryDNA ranks six candidate poets and lets the reader investigate those signals. I built the neural classifier, inference service, and React interface. Sakshi Verma developed the linguistic features, LightGBM model, and similar-line retrieval.',
    diagram: `           Stanza from React
                   |
               FastAPI
                   |
      +------------+-------------+
      v            v             v
  DistilBERT    LightGBM       SBERT
   10 passes   232 features   Retrieval
      |            |             |
     60%          40%            |
      +-----+------+             |
            v                    v
       Poet ranking        Similar lines
            |                    |
            +----------+---------+
                       v
            Interactive explanation`,
    diagramSummary: 'DistilBERT and LightGBM contribute 60 and 40 percent of the author scores. Sentence-BERT independently retrieves related lines for the reader to compare.',
    decisions: [
      {
        title: 'Give style its own representation',
        body: 'I fine-tuned DistilBERT on stanzas using up to 128 tokens per input. In parallel, LightGBM reads 32 features for prosody, rhyme, vocabulary, structure, and parts of speech, plus 150 compressed word features and 50 character features. That gives the second model 232 inputs.',
      },
      {
        title: 'Make uncertainty visible',
        body: 'The neural service runs ten predictions with dropout enabled. Averaging those predictions gives a distribution across poets, and their spread indicates how much the ranking varies. The interface also maps final-layer attention back to tokens so readers can explore the words the model attended to.',
      },
      {
        title: 'Let the reader compare actual lines',
        body: 'Sentence-BERT places the query and corpus lines in a shared 384-dimensional space. Cosine similarity finds nearby lines. Their role is to give the reader literary context alongside the weighted classifier scores.',
      },
    ],
    evidence: {
      title: 'Reading the attribution results',
      description: 'The deep-learning evaluation used 375 held-out stanzas. The project README also reports a separate rounded result for the combined system.',
      columns: ['Evaluation', 'Metric', 'Result'],
      rows: [['Held-out stanzas', 'Accuracy', '88.53%'], ['Held-out stanzas', 'Macro F1', '0.88'], ['Combined system', 'Accuracy', '88.5%']],
      takeaway: 'The local backend combines model probabilities at 60:40. If the Dockerized neural service on Hugging Face Spaces is unavailable, the interface flags the outage and returns the linguistic model’s prediction alone.',
    },
  },
  sage: {
    question: 'How does a study agent decide when to ask another question?',
    context: 'A syllabus lists what to cover, while the supporting material may be scattered across PDFs, links, and lecture transcripts. I built S.A.G.E. to turn that list into a study plan, retrieve material from the selected notebook, and decide whether each topic has enough support for a useful note.',
    diagram: `        Syllabus or topic list
                  |
                  v
           Planner / Ollama
                  |
                  v
    +----> Retriever / NotebookLM
    |             |
    |             v
    |       Coverage check
    |         |        |
    +-- follow up      | proceed
                       v
                Writer / Ollama
                       |
             Optional Studio visuals
                       |
                       v
              Markdown publisher
                       |
                 Obsidian vault`,
    diagramSummary: 'The planner groups related topics. A rules-based evaluator can loop back to the retriever for more material. The writer, optional visual step, and publisher create notes in an Obsidian vault.',
    decisions: [
      {
        title: 'Review the plan before retrieval',
        body: 'The planner groups related syllabus items so each retrieval request has a specific subject. A dry run shows the planned clusters, giving the student an opportunity to catch a misplaced topic before the workflow begins querying sources.',
      },
      {
        title: 'Bound the follow-up loop',
        body: 'LangGraph routes retrieved material through a rules-based evaluator. A short answer can trigger another query. A depth limit bounds the work per cluster, and a checkpoint lets the student resume a longer session after an interruption.',
      },
      {
        title: 'Publish notes that stay editable',
        body: 'Ollama synthesizes the retrieved text into structured Markdown with tables and Mermaid diagrams. An optional Studio stage adds visual material. The publisher writes frontmatter and places each note in its subject and unit folder in Obsidian.',
      },
    ],
    evidence: {
      title: 'How the default loop behaves',
      description: 'These settings control the amount of material the agent processes in one pass. They can be adjusted independently for different courses.',
      columns: ['Setting', 'Default', 'Effect'],
      rows: [['Cluster size', '3 topics', 'Limits each group'], ['Answer length', '500 chars', 'Triggers a follow-up below this level'], ['Retrieval depth', '2 retries', 'Caps follow-ups per cluster']],
      takeaway: 'A short answer is easy to detect. Completeness is harder to judge. The length check gives the agent a reason to search again, and the student can review the resulting notes against the syllabus.',
    },
  },
  'flight-delay-prediction': {
    question: 'How do seven itinerary fields become a delay estimate?',
    context: 'A traveler knows the route, airline, date, departure time, arrival time, and flight distance. The dashboard turns those details into an estimate in minutes and a low, moderate, or high risk label. The model and the interface each have a distinct role in producing that result.',
    diagram: ` Historical flights       Itinerary
         |                7 fields
         v                    |
 Training notebook            v
         |             Feature mapping
         v               21 columns
 Flight_Model.joblib          |
         |                    |
         +----------+---------+
                    v
             Model prediction
                    |
             Delay in minutes
                    |
             Threshold rules
                    |
                    v
     Streamlit estimate + risk label`,
    diagramSummary: 'The saved model consumes 21 features derived from seven itinerary inputs. Streamlit maps the estimated delay in minutes to one of three risk levels.',
    decisions: [
      {
        title: 'Turn the itinerary into a feature row',
        body: 'The form takes the date, airline, origin, destination, departure time, arrival time, and distance in miles. The preprocessing helper expands dates into calendar signals, looks up airline and airport delay averages, and groups distance into 250-mile intervals.',
      },
      {
        title: 'Keep inference consistent with training',
        body: 'The dashboard loads the saved model and passes it an ordered 21-column DataFrame. A debugging panel exposes the processed row, making it possible to check which airport identifiers, time blocks, and distance features the model received.',
      },
      {
        title: 'Separate the estimate from the label',
        body: 'The model returns a numeric delay. Streamlit assigns a risk label using two cutoffs. Changing a cutoff would change the label while leaving the estimated minutes intact.',
      },
    ],
    evidence: {
      title: 'Where the risk label changes',
      description: 'The dashboard applies the threshold to the raw prediction and displays the estimated minutes to one decimal place. These examples illustrate the boundary conditions in the code.',
      columns: ['Estimated delay', 'Example', 'Risk label'],
      rows: [['Below 15 min', '14.9 min', 'Low'], ['15 to under 30 min', '15.0 min', 'Moderate'], ['30 min and above', '30.0 min', 'High']],
      takeaway: 'The thresholds describe the interface. To assess prediction quality on future flights, I would hold out a later period and compare absolute error across routes and carriers.',
    },
  },
  'azure-audio-analytics': {
    question: 'What should a call analyst see before opening a recording?',
    context: 'A reviewer needs to find a relevant call, understand the discussion, and decide whether to listen to the full recording. Our team built a dashboard that brings a transcript, key topics, sentiment, and a summary into one view. I owned speech transcription and redaction of personally identifiable information.',
    diagram: `        WAV or MP3 upload
                |
                v
        Flask + Blob Storage
                |
          Azure Speech
                |
           PII redaction
                |
       Redacted transcript
                |
                v
          Gemini analysis
                |
    +-----------+-----------+
    v           v           v
 Sentiment    Topics     Summary
    |           |           |
    +-----------+-----------+
                v
        Cached result in Blob
                |
        Flask dashboard`,
    diagramSummary: 'Flask accepts recordings, Azure Speech produces the transcript, and the redaction stage prepares text for Gemini. The dashboard retrieves the saved sentiment, topics, and summary.',
    decisions: [
      {
        title: 'Create a clear handoff after transcription',
        body: 'My stage converts speech into text and redacts personal information before passing the transcript downstream. The raw recording and processed text live in separate containers, which lets the analysis stage consume a transcript independently of the audio upload.',
      },
      {
        title: 'Keep the dashboard responsive',
        body: 'The Flask interface accepts WAV and MP3 uploads. Separate services handle upload, transcription, and analysis. The browser polls for progress while those services work, then displays the result when it becomes available.',
      },
      {
        title: 'Reuse the result of a repeated upload',
        body: 'The result service caches analysis in Blob Storage. When a previously processed file is requested again, the dashboard can retrieve the saved output and avoid another call to the analysis service.',
      },
    ],
    evidence: {
      title: 'How a call moves through storage',
      description: 'The storage layout makes the boundary between pipeline stages visible. Each container holds a distinct artifact that the next stage can consume.',
      columns: ['Container', 'Artifact', 'Consumer'],
      rows: [['audio-files', 'WAV or MP3', 'Transcription service'], ['transcripts', 'Processed text', 'Gemini analysis'], ['results', 'Saved insights', 'Dashboard']],
      takeaway: 'The team split the work at these handoffs. Uttam Khatri handled uploads, Sakshi Verma implemented analysis and caching, and Tarun Phogat integrated and tested the dashboard.',
    },
  },
  'f1-pace-predictor': {
    question: 'How much might a change of tyres affect the next lap?',
    context: 'A fastest lap belongs to a particular driver, circuit, stint, and set of conditions. The dashboard combines historical sessions from 2018 through 2024 with a simulator. A reader can inspect a recorded lap, then change the tyre compound or age and explore a model estimate for the selected circuit.',
    diagram: `            FastF1 session data
                    |
         +----------+-----------+
         v                      v
   Recorded laps          Circuit data
         |                      |
         v                      v
     Telemetry           XGBoost vs.
     and stints            LightGBM
         |                      |
         v                      v
   Plotly charts          Saved model
         |                      |
         |       Scenario ----> |
         |                      v
         |                 Lap estimate
         |                      |
         +----------+-----------+
                    v
           Streamlit dashboard`,
    diagramSummary: 'Historical sessions feed the telemetry charts and circuit-specific training. Scenario controls supply the saved model with inputs for a predicted lap time.',
    decisions: [
      {
        title: 'Start with the recorded session',
        body: 'The driver view combines finishing position, fastest lap, and race status with a tyre-stint timeline. Plotly traces show speed, throttle, braking, RPM, and gear use on the fastest lap. They give the viewer a way to inspect where the driver accelerated or slowed down.',
      },
      {
        title: 'Choose a model for each circuit',
        body: 'The training notebook groups laps by event, skips groups with fewer than 500 records, and trains XGBoost and LightGBM regressors on each qualifying group. It saves the lower-RMSE model for that event so the app can load it on demand.',
      },
      {
        title: 'Change one condition at a time',
        body: 'The simulator accepts lap number, stint, tyre compound, tyre age, and weather. A reader can hold the other controls fixed and compare two tyre ages. Gemini can turn the predicted lap time into a short commentary for the dashboard.',
      },
    ],
    evidence: {
      title: 'What 0.700 seconds means at Bahrain',
      description: 'The notebook measures root mean squared error in seconds using a random 20% split within each event. The table shows three recorded model selections.',
      columns: ['Grand Prix', 'Selected model', 'Test RMSE'],
      rows: [['Bahrain', 'XGBoost', '0.700 s'], ['Saudi Arabia', 'XGBoost', '0.798 s'], ['Australia', 'XGBoost', '0.686 s']],
      takeaway: 'The same split informed model selection and the reported error. Holding out an entire future race weekend would give a more direct test of how the predictor handles a new event.',
    },
  },
} satisfies Record<string, Study>

export type ProjectSlug = keyof typeof caseStudies
