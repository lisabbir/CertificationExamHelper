window.QUESTION_DATA = [
  {
    "Title": "Exam DP-700 Topic 1 Question 1 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-1-discussion-p1322753.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 1,
    "QuestionText": "You have a Google Cloud Storage (GCS) container named storage1 that contains the files shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/55427c1e1fdb49f0afc0f85415a2c1f6_question_1.jpg\u0022\u003E\u003Cbr\u003EYou have a Fabric workspace named Workspace1 that has the cache for shortcuts enabled. Workspace1 contains a lakehouse named Lakehouse1. Lakehouse1 has the shortcuts shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/55427c1e1fdb49f0afc0f85415a2c1f6_question_2.jpg\u0022\u003E\u003Cbr\u003EYou need to read data from all the shortcuts.\u003Cbr\u003EWhich shortcuts will retrieve data from the cache?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Stores only",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Products only",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Stores and Products only",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Products, Stores, and Trips",
      "\u003Cstrong\u003EE.\u003C/strong\u003E Trips only",
      "\u003Cstrong\u003EF.\u003C/strong\u003E Products and Trips only"
    ],
    "SuggestedAnswer": "C",
    "ExplanationHtml": "When reading data from shortcuts in Fabric (in this case, from a lakehouse like Lakehouse1), the cache for shortcuts helps by storing the data locally for quick access. The last accessed timestamp and the cache expiration rules determine whether data is fetched from the cache or from the source (Google Cloud Storage, in this case).\u003Cbr\u003EProducts: The ProductFile.parquet was last accessed 12 hours ago. Since the cache has data available for up to\u003Cbr\u003E12 hours, it is likely that this data will be retrieved from the cache, as it hasn \u0027 t been too long since it was last accessed.\u003Cbr\u003EStores: The StoreFile.json was last accessed 4 hours ago, which is within the cache retention period.\u003Cbr\u003ETherefore, this data will also be retrieved from the cache.\u003Cbr\u003ETrips: The TripsFile.csv was last accessed 48 hours ago. Given that it \u0027 s outside the typical caching window (assuming the cache has a maximum retention period of around 24 hours), it would not be retrieved from the cache. Instead, it will likely require a fresh read from the source.",
    "QuestionImages": [
      "images/55427c1e1fdb49f0afc0f85415a2c1f6_question_1.jpg",
      "images/55427c1e1fdb49f0afc0f85415a2c1f6_question_2.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 1 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-1-discussion-p1120309.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 1,
    "QuestionText": "You have a Fabric workspace that contains two lakehouses named Lakehouse1 and Lakehouse2. Lakehouse1 contains staging data in a Delta table named Orderlines. Lakehouse2 contains a Type 2 slowly changing dimension (SCD) dimension table named Dim_Customer.\u003Cbr\u003EYou need to build a query that will combine data from Orderlines and Dim_Customer to create a new fact table named Fact_Orders. The new table must meet the following requirements:\u003Cbr\u003EEnable the analysis of customer orders based on historical attributes.\u003Cbr\u003EEnable the analysis of customer orders based on the current attributes.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/29d958ea3ad744b1a65243510ece5ec7_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/29d958ea3ad744b1a65243510ece5ec7_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/29d958ea3ad744b1a65243510ece5ec7_question_1.jpg"
    ],
    "AnswerImages": [
      "images/29d958ea3ad744b1a65243510ece5ec7_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 2 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-2-discussion-p1188470.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 2,
    "QuestionText": "You have a table in a Fabric lakehouse that contains the following data.\u003Cbr\u003E\u003Cimg src=\u0022images/342a939b558b439b901e06a15f07801f_question_1.jpg\u0022\u003E\u003Cbr\u003EYou have a notebook that contains the following code segment.\u003Cbr\u003E\u003Cimg src=\u0022images/342a939b558b439b901e06a15f07801f_question_2.jpg\u0022\u003E\u003Cbr\u003EFor each of the following statements, select Yes if the statement is true. Otherwise, select No.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/342a939b558b439b901e06a15f07801f_question_3.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/342a939b558b439b901e06a15f07801f_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/342a939b558b439b901e06a15f07801f_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/342a939b558b439b901e06a15f07801f_question_1.jpg",
      "images/342a939b558b439b901e06a15f07801f_question_2.jpg",
      "images/342a939b558b439b901e06a15f07801f_question_3.jpg"
    ],
    "AnswerImages": [
      "images/342a939b558b439b901e06a15f07801f_answer_1.jpg",
      "images/342a939b558b439b901e06a15f07801f_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 3 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-3-discussion-p1324392.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 3,
    "QuestionText": "You have a Fabric workspace named Workspace1 that contains an Apache Spark job definition named Job1.\u003Cbr\u003EYou have an Azure SQL database named Source1 that has public internet access disabled.\u003Cbr\u003EYou need to ensure that Job1 can access the data in Source1.\u003Cbr\u003EWhat should you create?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E a data management gateway",
      "\u003Cstrong\u003EB.\u003C/strong\u003E a managed private endpoint",
      "\u003Cstrong\u003EC.\u003C/strong\u003E an integration runtime",
      "\u003Cstrong\u003ED.\u003C/strong\u003E an on-premises data gateway"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 3 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-3-discussion-p1302908.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 3,
    "QuestionText": "You are developing a data engineering solution in Fabric by using Apache Spark.\u003Cbr\u003EYou need to monitor the performance of Spark workloads the solution must meet the following requirements\u003Cbr\u003E* Provide comprehensive information about the performance of the data engineering workloads.\u003Cbr\u003E* Identify stages and tasks that run slowly.\u003Cbr\u003E* Minimize administrative effort\u003Cbr\u003EWhat should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E workspace metrics in Fabric",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Spark job event logs",
      "\u003Cstrong\u003EC.\u003C/strong\u003E the Spark Ul",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Spark application logs"
    ],
    "SuggestedAnswer": "C",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 3 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-3-discussion-p1164027.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 3,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a Fabric eventstream that loads data into a table named Bike_Location in a KQL database. The table contains the following columns:\u003Cbr\u003EBikepointID\u003Cbr\u003EStreet\u003Cbr\u003ENeighbourhood\u003Cbr\u003ENo_Bikes\u003Cbr\u003ENo_Empty_Docks\u003Cbr\u003ETimestamp\u003Cbr\u003EYou need to apply transformation and filter logic to prepare the data for consumption. The solution must return data for a neighbourhood named Sands End when No_Bikes is at least 15. The results must be ordered by No_Bikes in ascending order.\u003Cbr\u003ESolution: You use the following code segment:\u003Cbr\u003E\u003Cimg src=\u0022images/3b42bf3f454c481fb1959ead923bc943_question_1.jpg\u0022\u003E\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E no"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "This code does not meet the goal because this is an SQL-like query and cannot be executed in KQL, which is required for the database.\u003Cbr\u003ECorrect code should look like:\u003Cbr\u003E\u003Cimg src=\u0022images/3b42bf3f454c481fb1959ead923bc943_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/3b42bf3f454c481fb1959ead923bc943_question_1.jpg"
    ],
    "AnswerImages": [
      "images/3b42bf3f454c481fb1959ead923bc943_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 4 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-4-discussion-p1202407.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 4,
    "QuestionText": "DRAG DROP\u003Cbr\u003EYou have a Fabric eventhouse that contains a KQL database. The database contains a table named TaxiData.\u003Cbr\u003EThe following is a sample of the data in TaxiData.\u003Cbr\u003E\u003Cimg src=\u0022images/ffcfe2d989a44db2800ed7928691b3f7_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to build two KQL queries. The solution must meet the following requirements:\u003Cbr\u003EOne of the queries must partition RunningTotalAmount by VendorID.\u003Cbr\u003EThe other query must create a column named FirstPickupDateTime that shows the first value of each hour from tpep_pickup_datetime partitioned by payment_type.\u003Cbr\u003EHow should you complete each query? To answer, drag the appropriate values the correct targets. Each value may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/ffcfe2d989a44db2800ed7928691b3f7_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/ffcfe2d989a44db2800ed7928691b3f7_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/ffcfe2d989a44db2800ed7928691b3f7_answer_2.jpg\u0022\u003E\u003Cbr\u003EPartition the RunningTotalAmount by VendorID. - Row_cumsum\u003Cbr\u003EThe Row_cumsum function computes the cumulative sum of a column while optionally restarting the accumulation based on a condition. In this case, it calculates the cumulative sum of total_amount for each VendorID, restarting when the VendorID changes (VendorID != prev(VendorID)).\u003Cbr\u003E\u003Cimg src=\u0022images/ffcfe2d989a44db2800ed7928691b3f7_answer_3.jpg\u0022\u003E\u003Cbr\u003ECreate a column FirstPickupDateTime that shows the first value of each hour from tpep_pickup_datetime, partitioned by payment_type - Row_window_session\u003Cbr\u003E\u003Cimg src=\u0022images/ffcfe2d989a44db2800ed7928691b3f7_answer_4.jpg\u0022\u003E",
    "QuestionImages": [
      "images/ffcfe2d989a44db2800ed7928691b3f7_question_1.jpg",
      "images/ffcfe2d989a44db2800ed7928691b3f7_question_2.jpg"
    ],
    "AnswerImages": [
      "images/ffcfe2d989a44db2800ed7928691b3f7_answer_1.jpg",
      "images/ffcfe2d989a44db2800ed7928691b3f7_answer_2.jpg",
      "images/ffcfe2d989a44db2800ed7928691b3f7_answer_3.jpg",
      "images/ffcfe2d989a44db2800ed7928691b3f7_answer_4.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 5 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-5-discussion-p1188710.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 5,
    "QuestionText": "You have a Fabric workspace that contains a Real-Time Intelligence solution and an eventhouse.\u003Cbr\u003EUsers report that from OneLake file explorer, they cannot see the data from the eventhouse.\u003Cbr\u003EYou enable OneLake availability for the eventhouse.\u003Cbr\u003EWhat will be copied to OneLake?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E only data added to new databases that are added to the eventhouse",
      "\u003Cstrong\u003EB.\u003C/strong\u003E only the existing data in the eventhouse",
      "\u003Cstrong\u003EC.\u003C/strong\u003E no data",
      "\u003Cstrong\u003ED.\u003C/strong\u003E both new data and existing data in the eventhouse",
      "\u003Cstrong\u003EE.\u003C/strong\u003E only new data added to the eventhouse"
    ],
    "SuggestedAnswer": "E",
    "ExplanationHtml": "When you enable OneLake availability for an eventhouse, both new and existing data in the eventhouse will be copied to OneLake. This feature ensures that data, whether newly ingested or already present, becomes available for access through OneLake, making it easier for users to interact with and explore the data directly from OneLake file explorer.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 5 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-5-discussion-p1121755.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 5,
    "QuestionText": "You are developing a data pipeline named Pipeline1.\u003Cbr\u003EYou need to add a Copy data activity that will copy data from a Snowflake data source to a Fabric warehouse.\u003Cbr\u003EWhat should you configure?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Degree of copy parallelism",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Fault tolerance",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Enable staging",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Enable logging"
    ],
    "SuggestedAnswer": "C",
    "ExplanationHtml": "When using the Copy data activity in a data pipeline to move data from Snowflake to a Fabric warehouse, the process often involves intermediate staging to handle data efficiently, especially for large datasets or cross-cloud data transfers.\u003Cbr\u003EStaging involves temporarily storing data in an intermediate location (e.g., Blob storage or Azure Data Lake) before loading it into the target destination.\u003Cbr\u003EFor cross-cloud data transfers (e.g., from Snowflake to Fabric), enabling staging ensures data is processed and stored temporarily in an efficient format for transfer.\u003Cbr\u003EStaging is especially useful when dealing with large datasets, ensuring the process is optimized and avoids memory limitations.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 6 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-6-discussion-p1144451.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 6,
    "QuestionText": "You have a Fabric workspace that contains a warehouse named Warehouse1. Warehouse1 contains the following tables and columns.\u003Cbr\u003E\u003Cimg src=\u0022images/e940392e703949ef9ad310c790f4a4ec_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to denormalize the tables and include the ContractType and StartDate columns in the Employee table. The solution must meet the following requirements:\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/e940392e703949ef9ad310c790f4a4ec_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/e940392e703949ef9ad310c790f4a4ec_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/e940392e703949ef9ad310c790f4a4ec_question_1.jpg",
      "images/e940392e703949ef9ad310c790f4a4ec_question_2.jpg"
    ],
    "AnswerImages": [
      "images/e940392e703949ef9ad310c790f4a4ec_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 6 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-6-discussion-p1127547.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 6,
    "QuestionText": "You need to troubleshoot the ad-hoc query issue.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/6d888939b8d04d69a2630687c334d7ed_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/6d888939b8d04d69a2630687c334d7ed_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/6d888939b8d04d69a2630687c334d7ed_question_1.jpg"
    ],
    "AnswerImages": [
      "images/6d888939b8d04d69a2630687c334d7ed_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 7 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-7-discussion-p1153730.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 7,
    "QuestionText": "You need to ensure that the authors can see only their respective sales data.\u003Cbr\u003EHow should you complete the statement? To answer, drag the appropriate values the correct targets. Each value may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content NOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/6ac718905fa0473da98794a635747cd7_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/6ac718905fa0473da98794a635747cd7_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/6ac718905fa0473da98794a635747cd7_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/6ac718905fa0473da98794a635747cd7_question_1.jpg"
    ],
    "AnswerImages": [
      "images/6ac718905fa0473da98794a635747cd7_answer_1.jpg",
      "images/6ac718905fa0473da98794a635747cd7_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 10 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-10-discussion-p1171951.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 10,
    "QuestionText": "You are implementing a medallion architecture in a Fabric lakehouse.\u003Cbr\u003EYou plan to create a dimension table that will contain the following columns:\u003Cbr\u003E* ID\u003Cbr\u003E* CustomerCode\u003Cbr\u003E* CustomerName\u003Cbr\u003E* CustomerAddress\u003Cbr\u003E* CustomerLocation\u003Cbr\u003E* ValidFrom\u003Cbr\u003E* ValidTo\u003Cbr\u003EYou need to ensure that the table supports the analysis of historical sales data by customer location at the time of each sale Which type of slowly changing dimension (SCD) should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Type 3",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Type 0",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Type 1",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Type 2"
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 11 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-11-discussion-p1123093.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 11,
    "QuestionText": "You need to resolve the sales data issue. The solution must minimize the amount of data transferred.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Spilt the dataflow into two dataflows.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Configure scheduled refresh for the dataflow.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Configure incremental refresh for the dataflow. Set Store rows from the past to 1 Month.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Configure incremental refresh for the dataflow. Set Refresh rows from the past to 1 Year.",
      "\u003Cstrong\u003EE.\u003C/strong\u003E Configure incremental refresh for the dataflow. Set Refresh rows from the past to 1 Month."
    ],
    "SuggestedAnswer": "E",
    "ExplanationHtml": "The sales data issue can be resolved by configuring incremental refresh for the dataflow. Incremental refresh allows for only the new or changed data to be processed, minimizing the amount of data transferred and improving performance.\u003Cbr\u003EThe solution specifies that data older than one month never changes, so setting the refresh period to 1 Month is appropriate. This ensures that only the most recent month of data will be refreshed, reducing unnecessary data transfers.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 13 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-13-discussion-p1281577.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 13,
    "QuestionText": "You have a Fabric workspace that contains a warehouse named DW1. DW1 is loaded by using a notebook named Notebook1.\u003Cbr\u003EYou need to identify which version of Delta was used when Notebook1 was executed.\u003Cbr\u003EWhat should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Real-Time hub",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Fabric Monitor",
      "\u003Cstrong\u003EC.\u003C/strong\u003E OneLake data hub",
      "\u003Cstrong\u003ED.\u003C/strong\u003E the Admin monitoring workspace",
      "\u003Cstrong\u003EE.\u003C/strong\u003E the Microsoft Fabric Capacity Metrics app"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 13 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-13-discussion-p1125871.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 13,
    "QuestionText": "You need to recommend a method to populate the POS1 data to the lakehouse medallion layers.\u003Cbr\u003EWhat should you recommend for each layer? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/c91e2442770941e480ddc2aa9bacdff0_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/c91e2442770941e480ddc2aa9bacdff0_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/c91e2442770941e480ddc2aa9bacdff0_question_1.jpg"
    ],
    "AnswerImages": [
      "images/c91e2442770941e480ddc2aa9bacdff0_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 14 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-14-discussion-p1180803.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 14,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou are processing streaming data from an external data provider.\u003Cbr\u003EYou have the following code segment.\u003Cbr\u003E\u003Cimg src=\u0022images/2ef2764e49cb4b50a292910598fea951_question_1.jpg\u0022\u003E\u003Cbr\u003EFor each of the following statements, select Yes if the statement is true. Otherwise, select No.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/2ef2764e49cb4b50a292910598fea951_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/2ef2764e49cb4b50a292910598fea951_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/2ef2764e49cb4b50a292910598fea951_answer_2.jpg\u0022\u003E\u003Cbr\u003ELitware from New York will be displayed at the top of the result set - Yes The data is sorted first by Location in descending order and then by UnitsSold in descending order. Since\u003Cbr\u003E\u0022New York\u0022 is alphabetically the last Location, it will appear first in the result set. Within \u0022New York\u0022, Litware has the highest UnitsSold (1000), so it will be displayed at the top.\u003Cbr\u003EFabrikam in Seattle will have value = 2 in the Rank column - No\u003Cbr\u003EThe row_rank_dense function assigns dense ranks based on UnitsSold within each location. In \u0022Seattle\u0022:\u003Cbr\u003EContoso has UnitsSold = 300 # Rank 1\u003Cbr\u003ELitware has UnitsSold = 100 # Rank 2\u003Cbr\u003EFabrikam also has UnitsSold = 100, so it shares the same rank (2) as Litware.\u003Cbr\u003ELitware in San Francisco will have the same value in the Rank column as Litware in New York - No The rank is calculated separately for each location. In \u0022San Francisco\u0022:\u003Cbr\u003EBoth Relecloud and Litware have UnitsSold = 500, so they share the same rank (1).\u003Cbr\u003EIn \u0022New York\u0022, Litware has the highest UnitsSold = 1000 # Rank 1.\u003Cbr\u003ESince ranks are calculated independently for each location, Litware in San Francisco does not share the same rank as Litware in New York.",
    "QuestionImages": [
      "images/2ef2764e49cb4b50a292910598fea951_question_1.jpg",
      "images/2ef2764e49cb4b50a292910598fea951_question_2.jpg"
    ],
    "AnswerImages": [
      "images/2ef2764e49cb4b50a292910598fea951_answer_1.jpg",
      "images/2ef2764e49cb4b50a292910598fea951_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 15 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-15-discussion-p1116320.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 15,
    "QuestionText": "You have a Fabric workspace named Workspace1 that contains a notebook named Notebook1.\u003Cbr\u003EIn Workspace1, you create a new notebook named Notebook2.\u003Cbr\u003EYou need to ensure that you can attach Notebook2 to the same Apache Spark session as Notebook1.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Enable high concurrency for notebooks.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Enable dynamic allocation for the Spark pool.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Increase the number of executors.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Change the runtime version."
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "To ensure that Notebook2 can attach to the same Apache Spark session as Notebook1, you need to enable high concurrency for notebooks. High concurrency allows multiple notebooks to share a Spark session, enabling them to run within the same Spark context and thus share resources like cached data, session state, and compute capabilities. This is particularly useful when you need notebooks to run in sequence or together while leveraging shared resources.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 16 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-16-discussion-p1174333.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 16,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou are building a data loading pattern for Fabric notebook workloads.\u003Cbr\u003EYou have the following code segment:\u003Cbr\u003E\u003Cimg src=\u0022images/ef52aa956dcd412a819675de40f28747_question_1.jpg\u0022\u003E\u003Cbr\u003EFor each of the following statements, select Yes if the statement is true. Otherwise, select No.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/ef52aa956dcd412a819675de40f28747_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/ef52aa956dcd412a819675de40f28747_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/ef52aa956dcd412a819675de40f28747_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/ef52aa956dcd412a819675de40f28747_question_1.jpg",
      "images/ef52aa956dcd412a819675de40f28747_question_2.jpg"
    ],
    "AnswerImages": [
      "images/ef52aa956dcd412a819675de40f28747_answer_1.jpg",
      "images/ef52aa956dcd412a819675de40f28747_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 17 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-17-discussion-p1121248.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 17,
    "QuestionText": "You have an Azure event hub. Each event contains the following fields:\u003Cbr\u003EBikepointID\u003Cbr\u003EStreet\u003Cbr\u003ENeighbourhood\u003Cbr\u003ELatitude\u003Cbr\u003ELongitude\u003Cbr\u003ENo_Bikes\u003Cbr\u003ENo_Empty_Docks\u003Cbr\u003EYou need to ingest the events. The solution must only retain events that have a Neighbourhood value of Chelsea, and then store the retained events in a Fabric lakehouse.\u003Cbr\u003EWhat should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E a KQL queryset",
      "\u003Cstrong\u003EB.\u003C/strong\u003E an eventstream",
      "\u003Cstrong\u003EC.\u003C/strong\u003E a streaming dataset",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Apache Spark Structured Streaming"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "An eventstream is the best solution for ingesting data from Azure Event Hub into Fabric, while applying filtering logic such as retaining only the events that have a Neighbourhood value of \u0022Chelsea.\u0022 Eventstreams in Microsoft Fabric are designed for handling real-time data streams and can apply transformation logic directly on incoming events. In this case, the eventstream can filter events based on the Neighbourhood field before storing the retained events in a Fabric lakehouse.\u003Cbr\u003EEventstreams are well-suited for stream processing, such as this case where you need to filter out only specific data (events with a Neighbourhood of \u0022Chelsea\u0022) before storing it in the lakehouse.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 18 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-18-discussion-p1154090.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 18,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a Fabric eventstream that loads data into a table named Bike_Location in a KQL database. The table contains the following columns:\u003Cbr\u003EBikepointID\u003Cbr\u003EStreet\u003Cbr\u003ENeighbourhood\u003Cbr\u003ENo_Bikes\u003Cbr\u003ENo_Empty_Docks\u003Cbr\u003ETimestamp\u003Cbr\u003EYou need to apply transformation and filter logic to prepare the data for consumption. The solution must return data for a neighbourhood named Sands End when No_Bikes is at least 15. The results must be ordered by No_Bikes in ascending order.\u003Cbr\u003ESolution: You use the following code segment:\u003Cbr\u003E\u003Cimg src=\u0022images/ccd2452d6da643f99cda11a181f5b4ac_question_1.jpg\u0022\u003E\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E no"
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "Filter Condition: It correctly filters rows where Neighbourhood is \u0022Sands End\u0022 and No_Bikes is greater than or equal to 15.\u003Cbr\u003ESorting: The sorting is explicitly done by No_Bikes in ascending order using sort by No_Bikes asc.\u003Cbr\u003EProjection: It projects the required columns (BikepointID, Street, Neighbourhood, No_Bikes, No_Empty_Docks, Timestamp), which minimizes the data returned for consumption.",
    "QuestionImages": [
      "images/ccd2452d6da643f99cda11a181f5b4ac_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 19 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-19-discussion-p1118832.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 19,
    "QuestionText": "You have a Fabric capacity that contains a workspace named Workspace1. Workspace1 contains a lakehouse named Lakehouse1, a data pipeline, a notebook, and several Microsoft Power BI reports.\u003Cbr\u003EA user named User1 wants to use SQL to analyze the data in Lakehouse1.\u003Cbr\u003EYou need to configure access for User1. The solution must meet the following requirements:\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Share Lakehouse1 with User1 directly and select Read all SQL endpoint data.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Assign User1 the Viewer role for Workspace1. Share Lakehouse1 with User1 and select Read all SQL endpoint data.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Share Lakehouse1 with User1 directly and select Build reports on the default semantic model.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Assign User1 the Member role for Workspace1. Share Lakehouse1 with User1 and select Read all SQL endpoint data."
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "To meet the specified requirements for User1, the solution must ensure:\u003Cbr\u003ERead access to the table data in Lakehouse1: User1 needs permission to access the data within Lakehouse1. By sharing Lakehouse1 with User1 and selecting the Read all SQL endpoint data option, User1 will be able to query the data via SQL endpoints.\u003Cbr\u003EPrevent Apache Spark usage: By sharing the lakehouse directly and selecting the SQL endpoint data option, you specifically enable SQL-based access to the data, preventing User1 from using Apache Spark to query the data.\u003Cbr\u003EPrevent access to other items in Workspace1: Assigning User1 the Viewer role for Workspace1 ensures that User1 can only view the shared items (in this case, Lakehouse1), without accessing other resources such as notebooks, pipelines, or Power BI reports within Workspace1.\u003Cbr\u003EThis approach provides the appropriate level of access while restricting User1 to only the required resources and preventing access to other workspace assets.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 20 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-20-discussion-p1144924.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 20,
    "QuestionText": "You have a Fabric workspace.\u003Cbr\u003EYou have semi-structured data.\u003Cbr\u003EYou need to read the data by using T-SQL, KQL, and Apache Spark. The data will only be written by using Spark.\u003Cbr\u003EWhat should you use to store the data?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E a lakehouse",
      "\u003Cstrong\u003EB.\u003C/strong\u003E an eventhouse",
      "\u003Cstrong\u003EC.\u003C/strong\u003E a datamart",
      "\u003Cstrong\u003ED.\u003C/strong\u003E a warehouse"
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "A lakehouse is the best option for storing semi-structured data when you need to read it using T-SQL, KQL, and Apache Spark. A lakehouse combines the flexibility of a data lake (which can handle semi-structured and unstructured data) with the performance features of a data warehouse. It allows data to be written using Apache Spark and can be queried using different technologies such as T-SQL (for SQL-based querying), KQL (Kusto Query Language for querying), and Apache Spark (for distributed processing). This solution is ideal when dealing with semi-structured data and requiring a versatile querying approach.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 20 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-20-discussion-p1134672.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 20,
    "QuestionText": "You have a Fabric workspace that contains an eventstream named EventStreaml. EventStreaml outputs events to a table named Tablel in a lakehouse. The streaming data is souiced from motorway sensors and represents the speed of cars.\u003Cbr\u003EYou need to add a transformation to EventStream1 to average the car speeds. The speeds must be grouped by non-overlapping and contiguous time intervals of one minute. Each event must belong to exactly one window.\u003Cbr\u003EWhich windowing function should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E hopping",
      "\u003Cstrong\u003EB.\u003C/strong\u003E sliding",
      "\u003Cstrong\u003EC.\u003C/strong\u003E session",
      "\u003Cstrong\u003ED.\u003C/strong\u003E tumbling"
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 20 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-20-discussion-p1119692.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 20,
    "QuestionText": "You have five Fabric workspaces.\u003Cbr\u003EYou are monitoring the execution of items by using Monitoring hub.\u003Cbr\u003EYou need to identify in which workspace a specific item runs.\u003Cbr\u003EWhich column should you view in Monitoring hub?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Start time",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Capacity",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Activity name",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Submitter",
      "\u003Cstrong\u003EE.\u003C/strong\u003E Item type",
      "\u003Cstrong\u003EF.\u003C/strong\u003E Job type",
      "\u003Cstrong\u003EG.\u003C/strong\u003E Location"
    ],
    "SuggestedAnswer": "G",
    "ExplanationHtml": "To identify in which workspace a specific item runs in Monitoring hub, you should view the Location column. This column indicates the workspace where the item is executed. Since you have multiple workspaces and need to track the execution of items across them, the Location column will show you the exact workspace associated with each item or job execution.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 22 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-22-discussion-p1193265.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 22,
    "QuestionText": "You have a Fabric workspace that contains a warehouse named Warehouse1. Warehouse! contains a table named Customer. Customer contains the following data.\u003Cbr\u003E\u003Cimg src=\u0022images/05ce077200dd4decafcf8e4ef3576ccb_question_1.jpg\u0022\u003E\u003Cbr\u003EYou have an internal Microsoft Entra user named User1 that has an email address of \u003Ca href=\u0022/cdn-cgi/l/email-protection\u0022 class=\u0022__cf_email__\u0022 data-cfemail=\u00222f5a5c4a5d1e6f4c40415b405c40014c4042\u0022\u003E[email\u0026nbsp;protected]\u003C/a\u003E.\u003Cbr\u003EYou need to provide User1 with access to the Customer table. The solution must prevent User1 from accessing the CreditCard column.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/05ce077200dd4decafcf8e4ef3576ccb_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/05ce077200dd4decafcf8e4ef3576ccb_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/05ce077200dd4decafcf8e4ef3576ccb_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/05ce077200dd4decafcf8e4ef3576ccb_question_1.jpg",
      "images/05ce077200dd4decafcf8e4ef3576ccb_question_2.jpg"
    ],
    "AnswerImages": [
      "images/05ce077200dd4decafcf8e4ef3576ccb_answer_1.jpg",
      "images/05ce077200dd4decafcf8e4ef3576ccb_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 22 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-22-discussion-p1132004.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 22,
    "QuestionText": "You have a Fabric notebook named Notebook1 that has been executing successfully for the last week.\u003Cbr\u003EDuring the last run, Notebook1executed nine jobs.\u003Cbr\u003EYou need to view the jobs in a timeline chart.\u003Cbr\u003EWhat should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Real-Time hub",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Monitoring hub",
      "\u003Cstrong\u003EC.\u003C/strong\u003E the job history from the application run",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Spark History Server",
      "\u003Cstrong\u003EE.\u003C/strong\u003E the run series from the details of the application run"
    ],
    "SuggestedAnswer": "E",
    "ExplanationHtml": "The run series from the details of the application run is the most detailed and relevant feature for visualizing job execution in a timeline format, making it the correct choice for this scenario. It provides an intuitive way to analyze job execution patterns and improve the efficiency of the notebook.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 22 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-22-discussion-p1108898.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 22,
    "QuestionText": "You have a Google Cloud Storage (GCS) container named storage1 that contains the files shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/5bf2ef08f56641d4b28c572eb869ab1b_question_1.jpg\u0022\u003E\u003Cbr\u003EYou have a Fabric workspace named Workspace1 that has the cache for shortcuts enabled. Workspace1 contains a lakehouse named Lakehouse1. Lakehouse1 has the shortcuts shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/5bf2ef08f56641d4b28c572eb869ab1b_question_2.jpg\u0022\u003E\u003Cbr\u003EYou need to read data from all the shortcuts.\u003Cbr\u003EWhich shortcuts will retrieve data from the cache?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Stores only",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Products only",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Stores and Products only",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Products, Stores, and Trips",
      "\u003Cstrong\u003EE.\u003C/strong\u003E Trips only",
      "\u003Cstrong\u003EF.\u003C/strong\u003E Products and Trips only"
    ],
    "SuggestedAnswer": "C",
    "ExplanationHtml": "When reading data from shortcuts in Fabric (in this case, from a lakehouse like Lakehouse1), the cache for shortcuts helps by storing the data locally for quick access. The last accessed timestamp and the cache expiration rules determine whether data is fetched from the cache or from the source (Google Cloud Storage, in this case).\u003Cbr\u003EProducts: The ProductFile.parquet was last accessed 12 hours ago. Since the cache has data available for up to 12 hours, it is likely that this data will be retrieved from the cache, as it hasn\u0027t been too long since it was last accessed.\u003Cbr\u003EStores: The StoreFile.json was last accessed 4 hours ago, which is within the cache retention period. Therefore, this data will also be retrieved from the cache.\u003Cbr\u003ETrips: The TripsFile.csv was last accessed 48 hours ago. Given that it\u0027s outside the typical caching window (assuming the cache has a maximum retention period of around 24 hours), it would not be retrieved from the cache. Instead, it will likely require a fresh read from the source.",
    "QuestionImages": [
      "images/5bf2ef08f56641d4b28c572eb869ab1b_question_1.jpg",
      "images/5bf2ef08f56641d4b28c572eb869ab1b_question_2.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 22 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-22-discussion-p1107912.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 22,
    "QuestionText": "You have a Fabric workspace that contains a warehouse named DW1. DW1 contains the following tables and columns.\u003Cbr\u003E\u003Cimg src=\u0022images/9fec86c73329426f87a5f1981f3ee479_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to create an output that presents the summarized values of all the order quantities by year and product. The results must include a summary of the order quantities at the year level for all the products.\u003Cbr\u003EHow should you complete the code? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/9fec86c73329426f87a5f1981f3ee479_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/9fec86c73329426f87a5f1981f3ee479_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/9fec86c73329426f87a5f1981f3ee479_question_1.jpg",
      "images/9fec86c73329426f87a5f1981f3ee479_question_2.jpg"
    ],
    "AnswerImages": [
      "images/9fec86c73329426f87a5f1981f3ee479_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 23 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-23-discussion-p1201848.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 23,
    "QuestionText": "You have a Fabric workspace that contains a lakehouse named Lakehousel. Lakehousel contains a table named Status_Target that has the following columns:\u003Cbr\u003E* Key\u003Cbr\u003E* Status\u003Cbr\u003E* LastModified\u003Cbr\u003EThe data source contains a table named Status.Source that has the same columns as Status_Target. Status.\u003Cbr\u003ESource is used to populate Status_Target. In a notebook name Notebook!, you load Status_Source to a DataFrame named sourceDF and Status_Target to a DataFrame named targetDF. You need to implement an incremental loading pattern by using Notebook-!. The solution must meet the following requirements:\u003Cbr\u003E* For all the matching records that have the same value of key, update the value of LastModified in Status_Target to the value of LastModified in Status_Source.\u003Cbr\u003E* Insert all the records that exist in Status_Source that do NOT exist in Status_Target.\u003Cbr\u003E* Set the value of Status in Status_Target to inactive for all the records that were last modified more than seven days ago and that do NOT exist in Status.Source.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/140490b8b92c418298a704aa47deb835_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/140490b8b92c418298a704aa47deb835_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/140490b8b92c418298a704aa47deb835_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/140490b8b92c418298a704aa47deb835_question_1.jpg"
    ],
    "AnswerImages": [
      "images/140490b8b92c418298a704aa47deb835_answer_1.jpg",
      "images/140490b8b92c418298a704aa47deb835_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 23 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-23-discussion-p1122718.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 23,
    "QuestionText": "You have a Fabric workspace that contains a warehouse named Warehouse1. Data is loaded daily into Warehouse1 by using data pipelines and stored procedures.\u003Cbr\u003EYou discover that the daily data load takes longer than expected.\u003Cbr\u003EYou need to monitor Warehouse1 to identify the names of users that are actively running queries.\u003Cbr\u003EWhich view should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E sys.dm_exec_connections",
      "\u003Cstrong\u003EB.\u003C/strong\u003E sys.dm_exec_requests",
      "\u003Cstrong\u003EC.\u003C/strong\u003E queryinsights.long_running_queries",
      "\u003Cstrong\u003ED.\u003C/strong\u003E queryinsights.frequently_run_queries",
      "\u003Cstrong\u003EE.\u003C/strong\u003E sys.dm_exec_sessions"
    ],
    "SuggestedAnswer": "E",
    "ExplanationHtml": "sys.dm_exec_sessions provides real-time information about all active sessions, including the user, session ID, and status of the session. You can filter on session status to see users actively running queries.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 25 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-25-discussion-p1214726.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 25,
    "QuestionText": "You have a Fabric workspace named Workspace1 that contains a lakehouse named Lakehouse1. Lakehouse1 contains the following tables:\u003Cbr\u003EOrders\u003Cbr\u003ECustomer\u003Cbr\u003EEmployee\u003Cbr\u003EThe Employee table contains Personally Identifiable Information (PII).\u003Cbr\u003EA data engineer is building a workflow that requires writing data to the Customer table, however, the user does NOT have the elevated permissions required to view the contents of the Employee table.\u003Cbr\u003EYou need to ensure that the data engineer can write data to the Customer table without reading data from the Employee table.\u003Cbr\u003EWhich three actions should you perform? Each correct answer presents part of the solution.\u003Cbr\u003ENOTE: Each correct selection is worth one point.",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Assign the data engineer the Contributor role for Workspace1.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Assign the data engineer the Contributor role for Workspace2.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Create a new workspace named Workspace2 that contains a new lakehouse named Lakehouse2.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Assign the data engineer the Viewer role for Workspace1.",
      "\u003Cstrong\u003EE.\u003C/strong\u003E Assign the data engineer the Viewer role for Workspace2.",
      "\u003Cstrong\u003EF.\u003C/strong\u003E Migrate the Employee table from Lakehouse1 to Lakehouse2.",
      "\u003Cstrong\u003EG.\u003C/strong\u003E Share Lakehouse1 with the data engineer."
    ],
    "SuggestedAnswer": "A,F,G",
    "ExplanationHtml": "To meet the requirements of ensuring that the data engineer can write data to the Customer table without reading data from the Employee table (which contains Personally Identifiable Information, or PII), you can implement the following steps:\u003Cbr\u003E* Share Lakehouse1 with the data engineer.\u003Cbr\u003EBy sharing Lakehouse1 with the data engineer, you provide the necessary access to the data within the lakehouse. However, this access should be controlled through roles and permissions, which will allow writing to the Customer table but prevent reading from the Employee table.\u003Cbr\u003E* Assign the data engineer the Contributor role for Workspace1.\u003Cbr\u003EAssigning the Contributor role for Workspace1 grants the data engineer the ability to perform actions such as writing to tables (e.g., the Customer table) within the workspace. This role typically allows users to modify and manage data without necessarily granting them access to view all data (e.g., PII data in the Employee table).\u003Cbr\u003E* Migrate the Employee table from Lakehouse1 to Lakehouse2.\u003Cbr\u003ETo prevent the data engineer from accessing the Employee table (which contains PII), you can migrate the Employee table to a separate lakehouse (Lakehouse2) or workspace (Workspace2). This separation of sensitive data ensures that the data engineer\u0027s access is restricted to the Customer table in Lakehouse1, while the Employee table can be managed separately and protected under different access controls.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 25 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-25-discussion-p1192761.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 25,
    "QuestionText": "You have a Fabric warehouse named DW1 that loads data by using a data pipeline named Pipeline1. Pipeline1 uses a Copy data activity with a dynamic SQL source. Pipeline1 is scheduled to run every 15 minutes.\u003Cbr\u003EYou discover that Pipeline1 keeps failing.\u003Cbr\u003EYou need to identify which SQL query was executed when the pipeline failed.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E From Monitoring hub, select the latest failed run of Pipeline1, and then view the output JSON.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E From Monitoring hub, select the latest failed run of Pipeline1, and then view the input JSON.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E From Real-time hub, select Fabric events, and then review the details of Microsoft.Fabric.\u003Cbr\u003EItemReadFailed.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E From Real-time hub, select Fabric events, and then review the details of Microsoft. Fabric.\u003Cbr\u003EItemUpdateFailed."
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "The input JSON contains the configuration details and parameters passed to the Copy data activity during execution, including the dynamically generated SQL query.\u003Cbr\u003EViewing the input JSON for the failed pipeline run provides direct insight into what query was executed at the time of failure.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 27 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-27-discussion-p1118051.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 27,
    "QuestionText": "Your company has a team of developers. The team creates Python libraries of reusable code that is used to transform data.\u003Cbr\u003EYou create a Fabric workspace name Workspace1 that will be used to develop extract, transform, and load (ETL) solutions by using notebooks.\u003Cbr\u003EYou need to ensure that the libraries are available by default to new notebooks in Workspace1.\u003Cbr\u003EWhich three actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.\u003Cbr\u003E\u003Cimg src=\u0022images/389036464ae5400fb57331549b45c570_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/389036464ae5400fb57331549b45c570_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/389036464ae5400fb57331549b45c570_question_1.jpg"
    ],
    "AnswerImages": [
      "images/389036464ae5400fb57331549b45c570_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 28 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-28-discussion-p1122262.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 28,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a Fabric eventstream that loads data into a table named Bike_Location in a KQL database. The table contains the following columns:\u003Cbr\u003EYou need to apply transformation and filter logic to prepare the data for consumption. The solution must return data for a neighbourhood named Sands End when No_Bikes is at least 15. The results must be ordered by No_Bikes in ascending order.\u003Cbr\u003ESolution: You use the following code segment:\u003Cbr\u003E\u003Cimg src=\u0022images/a642a1ba19bc4bbf9023e673616d8f67_question_1.jpg\u0022\u003E\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E no"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "This code does not meet the goal because this is an SQL-like query and cannot be executed in KQL, which is required for the database.\u003Cbr\u003ECorrect code should look like:\u003Cbr\u003E\u003Cimg src=\u0022images/a642a1ba19bc4bbf9023e673616d8f67_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/a642a1ba19bc4bbf9023e673616d8f67_question_1.jpg"
    ],
    "AnswerImages": [
      "images/a642a1ba19bc4bbf9023e673616d8f67_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 29 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-29-discussion-p1142784.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 29,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a Fabric eventstream that loads data into a table named Bike_Location in a KQL database. The table contains the following columns:\u003Cbr\u003EBikepointID\u003Cbr\u003EStreet\u003Cbr\u003ENeighbourhood\u003Cbr\u003ENo_Bikes\u003Cbr\u003ENo_Empty_Docks\u003Cbr\u003ETimestamp\u003Cbr\u003EYou need to apply transformation and filter logic to prepare the data for consumption. The solution must return data for a neighbourhood named Sands End when No_Bikes is at least 15. The results must be ordered by No_Bikes in ascending order.\u003Cbr\u003ESolution: You use the following code segment:\u003Cbr\u003E\u003Cimg src=\u0022images/07218515b333447d91db2652d82333bd_question_1.jpg\u0022\u003E\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E no"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "This code does not meet the goal because it uses sort by without specifying the order, which defaults to ascending, but explicitly mentioning asc improves clarity.\u003Cbr\u003ECorrect code should look like:\u003Cbr\u003E\u003Cimg src=\u0022images/07218515b333447d91db2652d82333bd_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/07218515b333447d91db2652d82333bd_question_1.jpg"
    ],
    "AnswerImages": [
      "images/07218515b333447d91db2652d82333bd_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 30 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-30-discussion-p1186132.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 30,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou have a Fabric workspace.\u003Cbr\u003EYou are debugging a statement and discover the following issues:\u003Cbr\u003ESometimes, the statement fails to return all the expected rows.\u003Cbr\u003EThe PurchaseDate output column is NOT in the expected format of mmm dd, yy.\u003Cbr\u003EYou need to resolve the issues. The solution must ensure that the data types of the results are retained. The results can contain blank cells.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/ab2619c8fde24bcb85de521f76795175_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/ab2619c8fde24bcb85de521f76795175_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/ab2619c8fde24bcb85de521f76795175_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/ab2619c8fde24bcb85de521f76795175_question_1.jpg"
    ],
    "AnswerImages": [
      "images/ab2619c8fde24bcb85de521f76795175_answer_1.jpg",
      "images/ab2619c8fde24bcb85de521f76795175_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 30 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-30-discussion-p1155272.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 30,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a KQL database that contains two tables named Stream and Reference. Stream contains streaming data in the following format.\u003Cbr\u003E\u003Cimg src=\u0022images/103402490cb847229c09f23bff485f4b_question_1.jpg\u0022\u003E\u003Cbr\u003EReference contains reference data in the following format.\u003Cbr\u003E\u003Cimg src=\u0022images/103402490cb847229c09f23bff485f4b_question_2.jpg\u0022\u003E\u003Cbr\u003EBoth tables contain millions of rows.\u003Cbr\u003EYou have the following KQL queryset.\u003Cbr\u003E\u003Cimg src=\u0022images/103402490cb847229c09f23bff485f4b_question_3.jpg\u0022\u003E\u003Cbr\u003EYou need to reduce how long it takes to run the KQL queryset.\u003Cbr\u003ESolution: You change project to extend.\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E No"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "Using extend retains all columns in the table, potentially increasing the size of the output unnecessarily.\u003Cbr\u003Eproject is more efficient because it selects only the required columns.",
    "QuestionImages": [
      "images/103402490cb847229c09f23bff485f4b_question_1.jpg",
      "images/103402490cb847229c09f23bff485f4b_question_2.jpg",
      "images/103402490cb847229c09f23bff485f4b_question_3.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 30 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-30-discussion-p1107547.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 30,
    "QuestionText": "You have a Fabric warehouse named DW1 that loads data by using a data pipeline named Pipeline1. Pipeline1 uses a Copy data activity with a dynamic SQL source. Pipeline1 is scheduled to run every 15 minutes.\u003Cbr\u003EYou discover that Pipeline1 keeps failing.\u003Cbr\u003EYou need to identify which SQL query was executed when the pipeline failed.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E From Monitoring hub, select the latest failed run of Pipeline1, and then view the output JSON.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E From Monitoring hub, select the latest failed run of Pipeline1, and then view the input JSON.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E From Real-time hub, select Fabric events, and then review the details of Microsoft.Fabric.ItemReadFailed.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E From Real-time hub, select Fabric events, and then review the details of Microsoft. Fabric.ItemUpdateFailed."
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "The input JSON contains the configuration details and parameters passed to the Copy data activity during execution, including the dynamically generated SQL query.\u003Cbr\u003EViewing the input JSON for the failed pipeline run provides direct insight into what query was executed at the time of failure.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 31 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-31-discussion-p1143734.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 31,
    "QuestionText": "You have a Fabric F32 capacity that contains a workspace. The workspace contains a warehouse named DW1 that is modelled by using MD5 hash surrogate keys.\u003Cbr\u003EDW1 contains a single fact table that has grown from 200 million rows to 500 million rows during the past year.\u003Cbr\u003EYou have Microsoft Power BI reports that are based on Direct Lake. The reports show year-over-year values.\u003Cbr\u003EUsers report that the performance of some of the reports has degraded over time and some visuals show errors.\u003Cbr\u003EYou need to resolve the performance issues. The solution must meet the following requirements:\u003Cbr\u003EProvide the best query performance.\u003Cbr\u003EMinimize operational costs.\u003Cbr\u003EWhich should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Change the MD5 hash to SHA256.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Increase the capacity.\u003Cbr\u003EC Enable V-Order",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Modify the surrogate keys to use a different data type.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Create views."
    ],
    "SuggestedAnswer": "C",
    "ExplanationHtml": "In this case, the key issue causing performance degradation likely stems from the use of MD5 hash surrogate keys. MD5 hashes are 128-bit values, which can be inefficient for large datasets like the 500 million rows in your fact table. Using a more efficient data type for surrogate keys (such as integer or bigint) would reduce the storage and processing overhead, leading to better query performance. This approach will improve performance while minimizing operational costs because it reduces the complexity of querying and indexing, as smaller data types are generally faster and more efficient to process.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 33 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-33-discussion-p1318870.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 33,
    "QuestionText": "You have an Azure Data Lake Storage Gen2 account named storage1 and an Amazon S3 bucket named storage2.\u003Cbr\u003EYou have the Delta Parquet files shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/f463da05357049b08c12935b4d4835c0_question_1.jpg\u0022\u003E\u003Cbr\u003EYou have a Fabric workspace named Workspace1 that has the cache for shortcuts enabled. Workspace1 contains a lakehouse named Lakehouse1. Lakehouse1 has the following shortcuts:\u003Cbr\u003EA shortcut to ProductFile aliased as Products\u003Cbr\u003EA shortcut to StoreFile aliased as Stores\u003Cbr\u003EA shortcut to TripsFile aliased as Trips\u003Cbr\u003EThe data from which shortcuts will be retrieved from the cache?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Trips and Stores only",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Products and Store only",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Stores only",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Products only",
      "\u003Cstrong\u003EE.\u003C/strong\u003E Products. Stores, and Trips"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "When the cache for shortcuts is enabled in Fabric, the data retrieval is governed by the caching behavior, which generally retains data for a specific period after it was last accessed. The data from the shortcuts will be retrieved from the cache if the data is stored in locations that support caching. Here \u0027 s a breakdown based on the data \u0027 s location:\u003Cbr\u003EProducts: The ProductFile is stored in Azure Data Lake Storage Gen2 (storage1). Since Azure Data Lake is a supported storage system in Fabric and the file is relatively small (50 MB), this data is most likely cached and can be retrieved from the cache.\u003Cbr\u003EStores: The StoreFile is stored in Amazon S3 (storage2), and even though it is stored in a different cloud provider, Fabric can cache data from Amazon S3 if caching is enabled. This data (25 MB) is likely cached and retrievable.\u003Cbr\u003ETrips: The TripsFile is stored in Amazon S3 (storage2) and is significantly larger (2 GB) compared to the other files. While Fabric can cache data from Amazon S3, the larger size of the file (2 GB) may exceed typical cache sizes or retention windows, causing this file to likely be retrieved directly from the source instead of the cache.",
    "QuestionImages": [
      "images/f463da05357049b08c12935b4d4835c0_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 33 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-33-discussion-p1111434.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 33,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a Fabric eventstream that loads data into a table named Bike_Location in a KQL database. The table contains the following columns:\u003Cbr\u003EYou need to apply transformation and filter logic to prepare the data for consumption. The solution must return data for a neighbourhood named Sands End when No_Bikes is at least 15. The results must be ordered by No_Bikes in ascending order.\u003Cbr\u003ESolution: You use the following code segment:\u003Cbr\u003E\u003Cimg src=\u0022images/a627595bc540407b813cf0314523dd3d_question_1.jpg\u0022\u003E\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E no"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "This code does not meet the goal because it uses sort by without specifying the order, which defaults to ascending, but explicitly mentioning asc improves clarity.\u003Cbr\u003ECorrect code should look like:\u003Cbr\u003E\u003Cimg src=\u0022images/a627595bc540407b813cf0314523dd3d_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/a627595bc540407b813cf0314523dd3d_question_1.jpg"
    ],
    "AnswerImages": [
      "images/a627595bc540407b813cf0314523dd3d_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 34 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-34-discussion-p1189919.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 34,
    "QuestionText": "You have a Fabric workspace that contains an eventhouse named Eventhouse1.\u003Cbr\u003EIn Eventhouse1, you plan to create a table named DeviceStreamData in a KQL database. The table will contain data based on the following sample.\u003Cbr\u003E\u003Cimg src=\u0022images/5c92047b825347ce9881b0351c69ac81_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/5c92047b825347ce9881b0351c69ac81_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/5c92047b825347ce9881b0351c69ac81_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/5c92047b825347ce9881b0351c69ac81_question_1.jpg"
    ],
    "AnswerImages": [
      "images/5c92047b825347ce9881b0351c69ac81_answer_1.jpg",
      "images/5c92047b825347ce9881b0351c69ac81_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 34 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-34-discussion-p1157789.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 34,
    "QuestionText": "You are building a Fabric notebook named MasterNotebookl in a workspace. MasterNotebookl contains the following code.\u003Cbr\u003E\u003Cimg src=\u0022images/cb6fff9cb8954b039e3e00e45d1155ca_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to ensure that the notebooks are executed in the following sequence:\u003Cbr\u003E1. Notebook_03\u003Cbr\u003E2. Notebook.Ol\u003Cbr\u003E3. Notebook_02\u003Cbr\u003EWhich two actions should you perform? Each correct answer presents part of the solution. NOTE: Each correct selection is worth one point.",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Add dependencies to the execution of Notebook_03.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Change the concurrency to 3.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Move the declaration of Notebook_03 to the top of the Directed Acyclic Graph (DAG) definition.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Move the declaration of Notebook_02 to the bottom of the Directed Acyclic Graph (DAG) definition.",
      "\u003Cstrong\u003EE.\u003C/strong\u003E Split the Directed Acyclic Graph (DAG) definition into three separate definitions.",
      "\u003Cstrong\u003EF.\u003C/strong\u003E Add dependencies to the execution of Note boo k_02."
    ],
    "SuggestedAnswer": "C,F",
    "ExplanationHtml": "",
    "QuestionImages": [
      "images/cb6fff9cb8954b039e3e00e45d1155ca_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 35 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-35-discussion-p1124511.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 35,
    "QuestionText": "You need to implement the solution for the book reviews.\u003Cbr\u003EWhich should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Create a Dataflow Gen2 dataflow.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Create a shortcut.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Enable external data sharing.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Create a data pipeline."
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "The requirement specifies that Litware plans to make the book reviews available in the lakehouse without making a copy of the data. In this case, creating a shortcut in Fabric is the most appropriate solution. A shortcut is a reference to the external data, and it allows Litware to access the book reviews stored in Amazon S3 without duplicating the data into the lakehouse.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 37 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-37-discussion-p1183698.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 37,
    "QuestionText": "You need to schedule the population of the medallion layers to meet the technical requirements.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Schedule a data pipeline that calls other data pipelines.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Schedule a notebook.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Schedule an Apache Spark job.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Schedule multiple data pipelines."
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "The technical requirements specify that:\u003Cbr\u003EMedallion layers must be fully populated sequentially (bronze # silver # gold). Each layer must be populated before the next.\u003Cbr\u003EIf any step fails, the process must notify the data engineers.\u003Cbr\u003EData imports should run simultaneously when possible.\u003Cbr\u003EWhy Use a Data Pipeline That Calls Other Data Pipelines?\u003Cbr\u003EA data pipeline provides a modular and reusable approach to orchestrating the sequential population of medallion layers.\u003Cbr\u003EBy calling other pipelines, each pipeline can focus on populating a specific layer (bronze, silver, or gold), simplifying development and maintenance.\u003Cbr\u003EA parent pipeline can handle:\u003Cbr\u003E- Sequential execution of child pipelines.\u003Cbr\u003E- Error handling to send email notifications upon failures.\u003Cbr\u003E- Parallel execution of tasks where possible (e.g., simultaneous imports into the bronze layer).",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 37 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-37-discussion-p1124132.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 37,
    "QuestionText": "You have an Azure Data Lake Storage Gen2 account named storage1 and an Amazon S3 bucket named storage2.\u003Cbr\u003EYou have the Delta Parquet files shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/c68784b4b5dd4848ae558c90551b5375_question_1.jpg\u0022\u003E\u003Cbr\u003EYou have a Fabric workspace named Workspace1 that has the cache for shortcuts enabled. Workspace1 contains a lakehouse named Lakehouse1. Lakehouse1 has the following shortcuts:\u003Cbr\u003EThe data from which shortcuts will be retrieved from the cache?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Trips and Stores only",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Products and Store only",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Stores only",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Products only",
      "\u003Cstrong\u003EE.\u003C/strong\u003E Products. Stores, and Trips"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "When the cache for shortcuts is enabled in Fabric, the data retrieval is governed by the caching behavior, which generally retains data for a specific period after it was last accessed. The data from the shortcuts will be retrieved from the cache if the data is stored in locations that support caching. Here\u0027s a breakdown based on the data\u0027s location:\u003Cbr\u003EProducts: The ProductFile is stored in Azure Data Lake Storage Gen2 (storage1). Since Azure Data Lake is a supported storage system in Fabric and the file is relatively small (50 MB), this data is most likely cached and can be retrieved from the cache.\u003Cbr\u003EStores: The StoreFile is stored in Amazon S3 (storage2), and even though it is stored in a different cloud provider, Fabric can cache data from Amazon S3 if caching is enabled. This data (25 MB) is likely cached and retrievable.\u003Cbr\u003ETrips: The TripsFile is stored in Amazon S3 (storage2) and is significantly larger (2 GB) compared to the other files. While Fabric can cache data from Amazon S3, the larger size of the file (2 GB) may exceed typical cache sizes or retention windows, causing this file to likely be retrieved directly from the source instead of the cache.",
    "QuestionImages": [
      "images/c68784b4b5dd4848ae558c90551b5375_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 37 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-37-discussion-p1110952.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 37,
    "QuestionText": "You need to populate the MAR1 data in the bronze layer.\u003Cbr\u003EWhich two types of activities should you include in the pipeline? Each correct answer presents part of the solution.\u003Cbr\u003ENOTE: Each correct selection is worth one point.",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E ForEach",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Copy data",
      "\u003Cstrong\u003EC.\u003C/strong\u003E WebHook",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Stored procedure"
    ],
    "SuggestedAnswer": "A,B",
    "ExplanationHtml": "MAR1 has seven entities, each accessible via a different API endpoint. A ForEach activity is required to iterate over these endpoints to fetch data from each one. It enables dynamic execution of API calls for each entity.\u003Cbr\u003EThe Copy data activity is the primary mechanism to extract data from REST APIs and load it into the bronze layer in Delta format. It supports native connectors for REST APIs and Delta, minimizing development effort.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 39 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-39-discussion-p1205348.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 39,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a KQL database that contains two tables named Stream and Reference. Stream contains streaming data in the following format.\u003Cbr\u003E\u003Cimg src=\u0022images/a887612bfdb442fc9aad5b454b05b6ad_question_1.jpg\u0022\u003E\u003Cbr\u003EReference contains reference data in the following format.\u003Cbr\u003E\u003Cimg src=\u0022images/a887612bfdb442fc9aad5b454b05b6ad_question_2.jpg\u0022\u003E\u003Cbr\u003EBoth tables contain millions of rows.\u003Cbr\u003EYou have the following KQL queryset.\u003Cbr\u003E\u003Cimg src=\u0022images/a887612bfdb442fc9aad5b454b05b6ad_question_3.jpg\u0022\u003E\u003Cbr\u003EYou need to reduce how long it takes to run the KQL queryset.\u003Cbr\u003ESolution: You move the filter to line 02.\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E No"
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "Moving the filter to line 02: Filtering the Stream table before performing the join operation reduces the number of rows that need to be processed during the join. This is an effective optimization technique for queries involving large datasets.",
    "QuestionImages": [
      "images/a887612bfdb442fc9aad5b454b05b6ad_question_1.jpg",
      "images/a887612bfdb442fc9aad5b454b05b6ad_question_2.jpg",
      "images/a887612bfdb442fc9aad5b454b05b6ad_question_3.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 40 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-40-discussion-p1109366.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 40,
    "QuestionText": "You have a Fabric workspace named Workspace1.\u003Cbr\u003EYou plan to integrate Workspace1 with Azure DevOps.\u003Cbr\u003EYou will use a Fabric deployment pipeline named deployPipeline1 to deploy items from Workspace1 to higher environment workspaces as part of a medallion architecture. You will run deployPipeline1 by using an API call from an Azure DevOps pipeline.\u003Cbr\u003EYou need to configure API authentication between Azure DevOps and Fabric.\u003Cbr\u003EWhich type of authentication should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E service principal",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Microsoft Entra username and password",
      "\u003Cstrong\u003EC.\u003C/strong\u003E managed private endpoint",
      "\u003Cstrong\u003ED.\u003C/strong\u003E workspace identity"
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "When integrating Azure DevOps with Fabric (Workspace1), using a service principal is the recommended authentication method. A service principal provides a way for applications (such as an Azure DevOps pipeline) to authenticate and interact with resources securely. It allows Azure DevOps to authenticate API calls to Fabric without requiring direct user credentials. This method is ideal for automating tasks such as deploying items through a Fabric deployment pipeline.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 41 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-41-discussion-p1303980.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 41,
    "QuestionText": "You have a Fabric workspace.\u003Cbr\u003EYou plan to deploy two Apache Spark environments that will each contain one of the following notebooks:\u003Cbr\u003E* Notebook 1: A data ingestion notebook that will run as a scheduled Spark job\u003Cbr\u003E* Notebook2; An ad hoc notebook for interactive data analysis that will be used by a team of analysts and data scientists You need to configure the Spark environments to meet the following requirements:\u003Cbr\u003E* For the environment that contains Notebook 1, minimize compute costs.\u003Cbr\u003E* For the environment that contains Notebook2, support multiple concurrent users.\u003Cbr\u003EWhat should you use for each environment? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/999c3313c39a498783a851e0bbfdb772_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/999c3313c39a498783a851e0bbfdb772_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/999c3313c39a498783a851e0bbfdb772_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/999c3313c39a498783a851e0bbfdb772_question_1.jpg"
    ],
    "AnswerImages": [
      "images/999c3313c39a498783a851e0bbfdb772_answer_1.jpg",
      "images/999c3313c39a498783a851e0bbfdb772_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 42 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-42-discussion-p1206432.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 42,
    "QuestionText": "You have a Fabric workspace that contains a data pipeline named Pipeline! as shown in the exhibit.\u003Cbr\u003E(Click the Exhibit tab.) What will occur the next time Pipelinel tuns?\u003Cbr\u003E\u003Cimg src=\u0022images/05274dff65384571b45531cf9f089f1d_question_1.jpg\u0022\u003E",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Execute procedure1 will run first, and then Copy_kdi will run.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Both activities will run simultaneously.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Copy.kdi will run first, and then Execute procedurel will run.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Copy.kdi will run and Execute procedurel will be skipped.",
      "\u003Cstrong\u003EE.\u003C/strong\u003E Execute procedurel will run and Copy_kdi will be skipped.",
      "\u003Cstrong\u003EF.\u003C/strong\u003E Both activities will be skipped."
    ],
    "SuggestedAnswer": "F",
    "ExplanationHtml": "",
    "QuestionImages": [
      "images/05274dff65384571b45531cf9f089f1d_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 42 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-42-discussion-p1193962.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 42,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou have a Fabric workspace that contains two lakehouses named Lakehouse1 and Lakehouse2. Lakehouse1 contains staging data in a Delta table named Orderlines. Lakehouse2 contains a Type 2 slowly changing dimension (SCD) dimension table named Dim_Customer.\u003Cbr\u003EYou need to build a query that will combine data from Orderlines and Dim_Customer to create a new fact table named Fact_Orders. The new table must meet the following requirements:\u003Cbr\u003EEnable the analysis of customer orders based on historical attributes.\u003Cbr\u003EEnable the analysis of customer orders based on the current attributes.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/521a3bf5dc0a4a529fea12a81e6b4136_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/521a3bf5dc0a4a529fea12a81e6b4136_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/521a3bf5dc0a4a529fea12a81e6b4136_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/521a3bf5dc0a4a529fea12a81e6b4136_question_1.jpg"
    ],
    "AnswerImages": [
      "images/521a3bf5dc0a4a529fea12a81e6b4136_answer_1.jpg",
      "images/521a3bf5dc0a4a529fea12a81e6b4136_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 44 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-44-discussion-p1119285.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 44,
    "QuestionText": "You have a Fabric workspace that contains a lakehouse and a notebook named Notebook1. Notebook1 reads data into a DataFrame from a table named Table1 and applies transformation logic. The data from the DataFrame is then written to a new Delta table named Table2 by using a merge operation.\u003Cbr\u003EYou need to consolidate the underlying Parquet files in Table1.\u003Cbr\u003EWhich command should you run?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E VACUUM",
      "\u003Cstrong\u003EB.\u003C/strong\u003E BROADCAST",
      "\u003Cstrong\u003EC.\u003C/strong\u003E OPTIMIZE",
      "\u003Cstrong\u003ED.\u003C/strong\u003E CACHE"
    ],
    "SuggestedAnswer": "C",
    "ExplanationHtml": "To consolidate the underlying Parquet files in Table1 and improve query performance by optimizing the data layout, you should use the OPTIMIZE command in Delta Lake. The OPTIMIZE command coalesces smaller files into larger ones and reorganizes the data for more efficient reads. This is particularly useful when working with large datasets in Delta tables, as it helps reduce the number of files and improves performance for subsequent queries or operations like MERGE.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 45 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-45-discussion-p1124799.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 45,
    "QuestionText": "You have a Fabric workspace that contains an eventstream named EventStream1.\u003Cbr\u003EYou discover that an EventStream1 transformation fails.\u003Cbr\u003EYou need to find the following error information:\u003Cbr\u003EThe error details, including the occurrence time\u003Cbr\u003EThe total number of errors\u003Cbr\u003EWhat should you use? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/be4b086b72e34517ba675f7b8bf54cf3_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/be4b086b72e34517ba675f7b8bf54cf3_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/be4b086b72e34517ba675f7b8bf54cf3_question_1.jpg"
    ],
    "AnswerImages": [
      "images/be4b086b72e34517ba675f7b8bf54cf3_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 45 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-45-discussion-p1123767.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 45,
    "QuestionText": "You have a Fabric workspace named Workspace1 that contains an Apache Spark job definition named Job1.\u003Cbr\u003EYou have an Azure SQL database named Source1 that has public internet access disabled.\u003Cbr\u003EYou need to ensure that Job1 can access the data in Source1.\u003Cbr\u003EWhat should you create?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E an on-premises data gateway",
      "\u003Cstrong\u003EB.\u003C/strong\u003E a managed private endpoint",
      "\u003Cstrong\u003EC.\u003C/strong\u003E an integration runtime",
      "\u003Cstrong\u003ED.\u003C/strong\u003E a data management gateway"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "To allow Job1 in Workspace1 to access an Azure SQL database (Source1) with public internet access disabled, you need to create a managed private endpoint. A managed private endpoint is a secure, private connection that enables services like Fabric (or other Azure services) to access resources such as databases, storage accounts, or other services within a virtual network (VNet) without requiring public internet access. This approach maintains the security and integrity of your data while enabling access to the Azure SQL database.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 45 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-45-discussion-p1123443.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 45,
    "QuestionText": "You have a Fabric workspace that contains an eventhouse and a KQL database named Database1. Database1 has the following:\u003Cbr\u003EPolicy1 sends data from Table1 to Table2.\u003Cbr\u003EThe following is a sample of the data in Table2.\u003Cbr\u003E\u003Cimg src=\u0022images/d8fe404da72c4b6ba4751d3ed2371fc7_question_1.jpg\u0022\u003E\u003Cbr\u003ERecently, the following actions were performed on Table1:\u003Cbr\u003EYou plan to load additional records to Table2.\u003Cbr\u003EWhich two records will load from Table1 to Table2? Each correct answer presents a complete solution.\u003Cbr\u003ENOTE: Each correct selection is worth one point.",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E \u003Cimg src=\u0022images/d8fe404da72c4b6ba4751d3ed2371fc7_option_1.jpg\u0022\u003E",
      "\u003Cstrong\u003EB.\u003C/strong\u003E \u003Cimg src=\u0022images/d8fe404da72c4b6ba4751d3ed2371fc7_option_2.jpg\u0022\u003E",
      "\u003Cstrong\u003EC.\u003C/strong\u003E \u003Cimg src=\u0022images/d8fe404da72c4b6ba4751d3ed2371fc7_option_3.jpg\u0022\u003E",
      "\u003Cstrong\u003ED.\u003C/strong\u003E \u003Cimg src=\u0022images/d8fe404da72c4b6ba4751d3ed2371fc7_option_4.jpg\u0022\u003E"
    ],
    "SuggestedAnswer": "B,D",
    "ExplanationHtml": "Changes to Table1 Structure:\u003Cbr\u003EImpact of Changes:\u003Cbr\u003ERecord B:\u003Cbr\u003EAccepted because it fully matches Table2\u0027s structure and data types.\u003Cbr\u003ERecord D:\u003Cbr\u003EAccepted because it fully matches Table2\u0027s structure and data types.",
    "QuestionImages": [
      "images/d8fe404da72c4b6ba4751d3ed2371fc7_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": [
      "images/d8fe404da72c4b6ba4751d3ed2371fc7_option_1.jpg",
      "images/d8fe404da72c4b6ba4751d3ed2371fc7_option_2.jpg",
      "images/d8fe404da72c4b6ba4751d3ed2371fc7_option_3.jpg",
      "images/d8fe404da72c4b6ba4751d3ed2371fc7_option_4.jpg"
    ]
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 46 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-46-discussion-p1178915.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 46,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou have a Fabric workspace that contains a warehouse named DW1. DW1 contains the following tables and columns.\u003Cbr\u003E\u003Cimg src=\u0022images/51270106912944f58540f6c918318ac0_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to create an output that presents the summarized values of all the order quantities by year and product. The results must include a summary of the order quantities at the year level for all the products.\u003Cbr\u003EHow should you complete the code? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/51270106912944f58540f6c918318ac0_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/51270106912944f58540f6c918318ac0_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/51270106912944f58540f6c918318ac0_question_1.jpg",
      "images/51270106912944f58540f6c918318ac0_question_2.jpg"
    ],
    "AnswerImages": [
      "images/51270106912944f58540f6c918318ac0_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 46 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-46-discussion-p1140095.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 46,
    "QuestionText": "You have a Fabric workspace named Workspacel that contains the following items:\u003Cbr\u003E* A Microsoft Power Bl report named Reportl\u003Cbr\u003E* A Power Bl dashboard named Dashboardl\u003Cbr\u003E* A semantic model named Modell\u003Cbr\u003E* A lakehouse name Lakehouse1\u003Cbr\u003EYour company requires that specific governance processes be implemented for the items. Which items can you endorse in Fabric?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Model1, Report1, and Dashboard1 only",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Lakehouse1, Modell, Report1 and Dashboard1",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Report1 and Dashboard1 only",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Lakehouse1, Modell, and Dashboard1 only",
      "\u003Cstrong\u003EE.\u003C/strong\u003E Lakehouse1, Model1, and Report1 only"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 47 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-47-discussion-p1138837.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 47,
    "QuestionText": "You are building a data loading pattern for Fabric notebook workloads.\u003Cbr\u003EYou have the following code segment:\u003Cbr\u003E\u003Cimg src=\u0022images/88bfd3575e484192a0822ccae2ee92bd_question_1.jpg\u0022\u003E\u003Cbr\u003EFor each of the following statements, select Yes if the statement is true. Otherwise, select No.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/88bfd3575e484192a0822ccae2ee92bd_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/88bfd3575e484192a0822ccae2ee92bd_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/88bfd3575e484192a0822ccae2ee92bd_question_1.jpg",
      "images/88bfd3575e484192a0822ccae2ee92bd_question_2.jpg"
    ],
    "AnswerImages": [
      "images/88bfd3575e484192a0822ccae2ee92bd_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 48 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-48-discussion-p1200736.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 48,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou have a Fabric workspace that contains an eventstream named EventStream1.\u003Cbr\u003EYou discover that an EventStream1 transformation fails.\u003Cbr\u003EYou need to find the following error information:\u003Cbr\u003EThe error details, including the occurrence time\u003Cbr\u003EThe total number of errors\u003Cbr\u003EWhat should you use? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/44379541dfd84957996421259cd8ecba_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/44379541dfd84957996421259cd8ecba_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/44379541dfd84957996421259cd8ecba_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/44379541dfd84957996421259cd8ecba_question_1.jpg"
    ],
    "AnswerImages": [
      "images/44379541dfd84957996421259cd8ecba_answer_1.jpg",
      "images/44379541dfd84957996421259cd8ecba_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 50 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-50-discussion-p1323795.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 50,
    "QuestionText": "You have a Fabric lakehouse that contains the resources shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/ff0ac72a24714c7aa13491ff422644d0_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to use a notebook to query for customers in the United States and load the filtered data into USCustomers. The solution must minimize the number of scripts used.\u003Cbr\u003EWhich statement should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E customers.write.format( \u0022 parquet \u0022 ).mode( \u0022 append \u0022 ).save( \u0022 Tables/USCustomers \u0022 )",
      "\u003Cstrong\u003EB.\u003C/strong\u003E customers.write.format( \u0022 delta \u0022 ).mode( \u0022 overwrite \u0022 ).saveAsTable( \u0022 USCustomers \u0022 )",
      "\u003Cstrong\u003EC.\u003C/strong\u003E customers.write.format( \u0022 delta \u0022 ).mode( \u0022 overwrite \u0022 ).save( \u0022 Tables/USCustomers \u0022 )",
      "\u003Cstrong\u003ED.\u003C/strong\u003E customers.write.format( \u0022 parquet \u0022 ).mode( \u0022 append \u0022 ).saveAsTable( \u0022 USCustomers \u0022 )"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "",
    "QuestionImages": [
      "images/ff0ac72a24714c7aa13491ff422644d0_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 50 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-50-discussion-p1184021.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 50,
    "QuestionText": "You have a Fabric workspace that contains a lakehouse named Lakehouse1. Data is ingested into Lakehouse1 as one flat table. The table contains the following columns.\u003Cbr\u003E\u003Cimg src=\u0022images/5a38141b7876473bab03cc73403221b0_question_1.jpg\u0022\u003E\u003Cbr\u003EYou plan to load the data into a dimensional model and implement a star schema. From the original flat table, you create two tables named FactSales and DimProduct. You will track changes in DimProduct.\u003Cbr\u003EYou need to prepare the data.\u003Cbr\u003EWhich three columns should you include in the DimProduct table? Each correct answer presents part of the solution.\u003Cbr\u003ENOTE: Each correct selection is worth one point.",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Date",
      "\u003Cstrong\u003EB.\u003C/strong\u003E ProductName",
      "\u003Cstrong\u003EC.\u003C/strong\u003E ProductColor",
      "\u003Cstrong\u003ED.\u003C/strong\u003E TransactionID",
      "\u003Cstrong\u003EE.\u003C/strong\u003E SalesAmount",
      "\u003Cstrong\u003EF.\u003C/strong\u003E ProductID"
    ],
    "SuggestedAnswer": "B,C,F",
    "ExplanationHtml": "In a star schema, the DimProduct table serves as a dimension table that contains descriptive attributes about products. It will provide context for the FactSales table, which contains transactional data. The following columns should be included in the DimProduct table:\u003Cbr\u003E* ProductName: The ProductName is an important descriptive attribute of the product, which is needed for analysis and reporting in a dimensional model.\u003Cbr\u003E* ProductColor: ProductColor is another descriptive attribute of the product. In a star schema, it makes sense to include attributes like color in the dimension table to help categorize products in the analysis.\u003Cbr\u003E* ProductID: ProductID is the primary key for the DimProduct table, which will be used to join the FactSales table to the product dimension. It\u0027s essential for uniquely identifying each product in the model.",
    "QuestionImages": [
      "images/5a38141b7876473bab03cc73403221b0_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 52 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-52-discussion-p1207807.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 52,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a KQL database that contains two tables named Stream and Reference. Stream contains streaming data in the following format.\u003Cbr\u003E\u003Cimg src=\u0022images/0e65c7c7a498473f9125839a989734e5_question_1.jpg\u0022\u003E\u003Cbr\u003EReference contains reference data in the following format.\u003Cbr\u003E\u003Cimg src=\u0022images/0e65c7c7a498473f9125839a989734e5_question_2.jpg\u0022\u003E\u003Cbr\u003EBoth tables contain millions of rows.\u003Cbr\u003EYou have the following KQL queryset.\u003Cbr\u003E\u003Cimg src=\u0022images/0e65c7c7a498473f9125839a989734e5_question_3.jpg\u0022\u003E\u003Cbr\u003EYou need to reduce how long it takes to run the KQL queryset.\u003Cbr\u003ESolution: You add the make_list() function to the output columns.\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E No"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "Adding an aggregation like make_list() would require additional processing and memory, which could make the query slower.",
    "QuestionImages": [
      "images/0e65c7c7a498473f9125839a989734e5_question_1.jpg",
      "images/0e65c7c7a498473f9125839a989734e5_question_2.jpg",
      "images/0e65c7c7a498473f9125839a989734e5_question_3.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 52 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-52-discussion-p1133669.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 52,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou are building a data loading pattern for Fabric notebook workloads.\u003Cbr\u003EYou have the following code segment:\u003Cbr\u003E\u003Cimg src=\u0022images/56356907c5d841bb90d61a51c54cdb67_question_1.jpg\u0022\u003E\u003Cbr\u003EFor each of the following statements, select Yes if the statement is true. Otherwise, select No.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/56356907c5d841bb90d61a51c54cdb67_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/56356907c5d841bb90d61a51c54cdb67_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/56356907c5d841bb90d61a51c54cdb67_question_1.jpg",
      "images/56356907c5d841bb90d61a51c54cdb67_question_2.jpg"
    ],
    "AnswerImages": [
      "images/56356907c5d841bb90d61a51c54cdb67_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 52 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-52-discussion-p1118438.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 52,
    "QuestionText": "You have a Fabric workspace named Workspace1_DEV that contains the following items:\u003Cbr\u003EYou create a deployment pipeline named Pipeline1 to move items from Workspace1_DEV to a new workspace named Workspace1_TEST.\u003Cbr\u003EYou deploy all the items from Workspace1_DEV to Workspace1_TEST.\u003Cbr\u003EFor each of the following statements, select Yes if the statement is true. Otherwise, select No.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/35408bb0bc6848ec8938edf242f77a81_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/35408bb0bc6848ec8938edf242f77a81_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/35408bb0bc6848ec8938edf242f77a81_question_1.jpg"
    ],
    "AnswerImages": [
      "images/35408bb0bc6848ec8938edf242f77a81_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 56 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-56-discussion-p1204301.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 56,
    "QuestionText": "You need to ensure that the authors can see only their respective sales data.\u003Cbr\u003EHow should you complete the statement? To answer, drag the appropriate values the correct targets. Each value may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content NOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/643f52b3a3d541249c81223f92bd1b16_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/643f52b3a3d541249c81223f92bd1b16_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/643f52b3a3d541249c81223f92bd1b16_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/643f52b3a3d541249c81223f92bd1b16_question_1.jpg"
    ],
    "AnswerImages": [
      "images/643f52b3a3d541249c81223f92bd1b16_answer_1.jpg",
      "images/643f52b3a3d541249c81223f92bd1b16_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 56 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-56-discussion-p1147748.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 56,
    "QuestionText": "You have a Fabric warehouse named DW1 that contains four staging tables named ProductCategory, ProductSubcategory, Product, and SalesOrder. ProductCategory, ProductSubcategory, and Product are used often in analytical queries.\u003Cbr\u003EYou need to implement a star schema for DW1. The solution must minimize development effort.\u003Cbr\u003EWhich design approach should you use? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/b975a38ea8ae438faa004c100429e24a_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/b975a38ea8ae438faa004c100429e24a_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/b975a38ea8ae438faa004c100429e24a_question_1.jpg"
    ],
    "AnswerImages": [
      "images/b975a38ea8ae438faa004c100429e24a_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 57 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-57-discussion-p1287845.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 57,
    "QuestionText": "You have a Fabric workspace named Workspace1 that contains three notebooks named notebook_01, notebook_02, and notebook_03.\u003Cbr\u003EYou are building a new notebook in Workspace1 that will contain the following Directed Acyclic Graph (DAG) definition.\u003Cbr\u003E\u003Cimg src=\u0022images/9dc1e42bbc084d73a5d17edf06605e78_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to modify the DAG definition to meet the following requirements:\u003Cbr\u003E* Ensure that notebook.01 and notebook_02 run in parallel.\u003Cbr\u003E* Ensure that notebook_02 only runs after the execution of notebook_03 is complete.\u003Cbr\u003EHow should you modify the DAG definition?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Create a second DAG definition. Move notebook_03 and notebook_02 to the new DAG definition",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Create two stages in the DAG definition. Add notebook_03 to the first stage. Add notebook_01 and notebook_02 to the second stage.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Move the declaration of notebook 03 to the top of the DAG definition. Add a new stage that contains notebook 01 and notebook 02.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Move the notebook_03 declaration to the top of the DAG definition. Add a concurrency to notebook_02 and notebook_01."
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "",
    "QuestionImages": [
      "images/9dc1e42bbc084d73a5d17edf06605e78_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 57 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-57-discussion-p1205907.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 57,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou are building a data loading pattern for Fabric notebook workloads.\u003Cbr\u003EYou have the following code segment:\u003Cbr\u003E\u003Cimg src=\u0022images/a0951feeb53a483e8d181e291ff8e13a_question_1.jpg\u0022\u003E\u003Cbr\u003EFor each of the following statements, select Yes if the statement is true. Otherwise, select No.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/a0951feeb53a483e8d181e291ff8e13a_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/a0951feeb53a483e8d181e291ff8e13a_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/a0951feeb53a483e8d181e291ff8e13a_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/a0951feeb53a483e8d181e291ff8e13a_question_1.jpg",
      "images/a0951feeb53a483e8d181e291ff8e13a_question_2.jpg"
    ],
    "AnswerImages": [
      "images/a0951feeb53a483e8d181e291ff8e13a_answer_1.jpg",
      "images/a0951feeb53a483e8d181e291ff8e13a_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 57 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-57-discussion-p1174616.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 57,
    "QuestionText": "You have a Fabric workspace named Workspace1 that contains a warehouse named Warehouse2. A team of data analysts has Viewer role access to Workspace1. You create a table by running the following statement.\u003Cbr\u003E\u003Cimg src=\u0022images/e0a912723d354fe29a82b1f0f284d95a_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to ensure that the team can view only the first two characters and the last four characters of the Creditcard attribute.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/e0a912723d354fe29a82b1f0f284d95a_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/e0a912723d354fe29a82b1f0f284d95a_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/e0a912723d354fe29a82b1f0f284d95a_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/e0a912723d354fe29a82b1f0f284d95a_question_1.jpg",
      "images/e0a912723d354fe29a82b1f0f284d95a_question_2.jpg"
    ],
    "AnswerImages": [
      "images/e0a912723d354fe29a82b1f0f284d95a_answer_1.jpg",
      "images/e0a912723d354fe29a82b1f0f284d95a_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 57 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-57-discussion-p1125537.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 57,
    "QuestionText": "You need to create the product dimension.\u003Cbr\u003EHow should you complete the Apache Spark SQL code? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/f5dbc89aec65495082d251f5194b866b_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/f5dbc89aec65495082d251f5194b866b_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/f5dbc89aec65495082d251f5194b866b_question_1.jpg"
    ],
    "AnswerImages": [
      "images/f5dbc89aec65495082d251f5194b866b_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 59 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-59-discussion-p1282617.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 59,
    "QuestionText": "You need to recommend a solution to resolve the MAR1 connectivity issues. The solution must minimize development effort. What should you recommend?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Add a ForEach activity to the data pipeline.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Configure retries for the Copy data activity.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Configure Fault tolerance for the Copy data activity.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Call a notebook from the data pipeline."
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "Topic 2, Litware, IncCase Study\u003Cbr\u003EThis is a case study. Case studies are not timed separately. You can use as much exam time as you would like to complete each case. However, there may be additional case studies and sections on this exam. You must manage your time to ensure that you are able to complete all questions included on this exam in the time provided.\u003Cbr\u003ETo answer the questions included in a case study, you will need to reference information that is provided in the case study. Case studies might contain exhibits and other resources that provide more information about the scenario that is described in the case study. Each question is independent of the other questions in this case study.\u003Cbr\u003EAt the end of this case study, a review screen will appear. This screen allows you to review your answers and to make changes before you move to the next section of the exam. After you begin a new section, you cannot return to this section.\u003Cbr\u003ETo start the case study\u003Cbr\u003ETo display the first question in this case study, click the Next button. Use the buttons in the left pane to explore the content of the case study before you answer the questions. Clicking these buttons displays information such as business requirements, existing environment, and problem statements. If the case study has an All Information tab, note that the information displayed is identical to the information displayed on the subsequent tabs. When you are ready to answer a question, click the Question button to return to the question.\u003Cbr\u003EOverview\u003Cbr\u003ELitware, Inc. is a publishing company that has an online bookstore and several retail bookstores worldwide.\u003Cbr\u003ELitware also manages an online advertising business for the authors it represents.\u003Cbr\u003EExisting Environment. Fabric Environment\u003Cbr\u003ELitware has a Fabric workspace named Workspace1. High concurrency is enabled for Workspace1.\u003Cbr\u003EThe company has a data engineering team that uses Python for data processing.\u003Cbr\u003EExisting Environment. Data Processing\u003Cbr\u003EThe retail bookstores send sales data at the end of each business day, while the online bookstore constantly provides logs and sales data to a central enterprise resource planning (ERP) system.\u003Cbr\u003ELitware implements a medallion architecture by using the following three layers: bronze, silver, and gold. The sales data is ingested from the ERP system as Parquet files that land in the Files folder in a lakehouse.\u003Cbr\u003ENotebooks are used to transform the files in a Delta table for the bronze and silver layers. The gold layer is in a warehouse that has V-Order disabled.\u003Cbr\u003ELitware has image files of book covers in Azure Blob Storage. The files are loaded into the Files folder.\u003Cbr\u003EExisting Environment. Sales Data\u003Cbr\u003EMonth-end sales data is processed on the first calendar day of each month. Data that is older than one month never changes.\u003Cbr\u003EIn the source system, the sales data refreshes every six hours starting at midnight each day.\u003Cbr\u003EThe sales data is captured in a Dataflow Gen1 dataflow. When the dataflow runs, new and historical data is captured. The dataflow captures the following fields of the source:\u003Cbr\u003ESales Date\u003Cbr\u003EAuthor\u003Cbr\u003EPrice\u003Cbr\u003EUnits\u003Cbr\u003ESKU\u003Cbr\u003EA table named AuthorSales stores the sales data that relates to each author. The table contains a column named AuthorEmail. Authors authenticate to a guest Fabric tenant by using their email address.\u003Cbr\u003EExisting Environment. Security Groups\u003Cbr\u003ELitware has the following security groups:\u003Cbr\u003ESales\u003Cbr\u003EFabric Admins\u003Cbr\u003EStreaming Admins\u003Cbr\u003EExisting Environment. Performance Issues\u003Cbr\u003EBusiness users perform ad-hoc queries against the warehouse. The business users indicate that reports against the warehouse sometimes run for two hours and fail to load as expected. Upon further investigation, the data engineering team receives the following error message when the reports fail to load: \u0022The SQL query failed while running.\u0022 The data engineering team wants to debug the issue and find queries that cause more than one failure.\u003Cbr\u003EWhen the authors have new book releases, there is often an increase in sales activity. This increase slows the data ingestion process.\u003Cbr\u003EThe company\u0027s sales team reports that during the last month, the sales data has NOT been up-to-date when they arrive at work in the morning.\u003Cbr\u003ERequirements. Planned Changes\u003Cbr\u003ELitware recently signed a contract to receive book reviews. The provider of the reviews exposes the data in Amazon Simple Storage Service (Amazon S3) buckets.\u003Cbr\u003ELitware plans to manage Search Engine Optimization (SEO) for the authors. The SEO data will be streamed from a REST API.\u003Cbr\u003ERequirements. Version Control\u003Cbr\u003ELitware plans to implement a version control solution in Fabric that will use GitHub integration and follow the principle of least privilege.\u003Cbr\u003ERequirements. Governance Requirements\u003Cbr\u003ETo control data platform costs, the data platform must use only Fabric services and items. Additional Azure resources must NOT be provisioned.\u003Cbr\u003ERequirements. Data Requirements\u003Cbr\u003ELitware identifies the following data requirements:\u003Cbr\u003EProcess the SEO data in near-real-time (NRT).\u003Cbr\u003EMake the book reviews available in the lakehouse without making a copy of the data.\u003Cbr\u003EWhen a new book cover image arrives in the Files folder, process the image as soon as possible.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 59 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-59-discussion-p1126254.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 59,
    "QuestionText": "You need to schedule the population of the medallion layers to meet the technical requirements.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Schedule a data pipeline that calls other data pipelines.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Schedule a notebook.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Schedule an Apache Spark job.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Schedule multiple data pipelines."
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "The technical requirements specify that:\u003Cbr\u003EWhy Use a Data Pipeline That Calls Other Data Pipelines?\u003Cbr\u003E- Sequential execution of child pipelines.\u003Cbr\u003E- Error handling to send email notifications upon failures.\u003Cbr\u003E- Parallel execution of tasks where possible (e.g., simultaneous imports into the bronze layer).",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 59 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-59-discussion-p1110358.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 59,
    "QuestionText": "You have a Fabric workspace that contains a semantic model named Model1.\u003Cbr\u003EYou need to dynamically execute and monitor the refresh progress of Model1.\u003Cbr\u003EWhat should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Monitoring hub",
      "\u003Cstrong\u003EB.\u003C/strong\u003E dynamic management views in Microsoft SQL Server Management Studio",
      "\u003Cstrong\u003EC.\u003C/strong\u003E dynamic management views in Azure Data Studio",
      "\u003Cstrong\u003ED.\u003C/strong\u003E a semantic link in a notebook"
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 60 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-60-discussion-p1316854.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 60,
    "QuestionText": "You have a Fabric workspace named WS1 that has the following configurations:\u003Cbr\u003EContains a custom Apache Spark pool named PoolA that is the default pool Contains a custom environment named Env1 that is the default environment Has Customize compute configurations for items set to Off Has high concurrency mode enabled WS1 contains a notebook named Notebook1 that is attached to Env1. The first cell in Notebook1 contains the following text.\u003Cbr\u003E%pip install\u003Cbr\u003EFor each of the following statements, select Yes if the statement is true. Otherwise, select No.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/d6a200e3348840cf953e3160faee1e4e_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/d6a200e3348840cf953e3160faee1e4e_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/d6a200e3348840cf953e3160faee1e4e_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/d6a200e3348840cf953e3160faee1e4e_question_1.jpg"
    ],
    "AnswerImages": [
      "images/d6a200e3348840cf953e3160faee1e4e_answer_1.jpg",
      "images/d6a200e3348840cf953e3160faee1e4e_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 62 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-62-discussion-p1115900.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 62,
    "QuestionText": "You have a Fabric workspace that contains a Real-Time Intelligence solution and an eventhouse.\u003Cbr\u003EUsers report that from OneLake file explorer, they cannot see the data from the eventhouse.\u003Cbr\u003EYou enable OneLake availability for the eventhouse.\u003Cbr\u003EWhat will be copied to OneLake?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E only data added to new databases that are added to the eventhouse",
      "\u003Cstrong\u003EB.\u003C/strong\u003E only the existing data in the eventhouse",
      "\u003Cstrong\u003EC.\u003C/strong\u003E no data",
      "\u003Cstrong\u003ED.\u003C/strong\u003E both new data and existing data in the eventhouse",
      "\u003Cstrong\u003EE.\u003C/strong\u003E only new data added to the eventhouse"
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "When you enable OneLake availability for an eventhouse, both new and existing data in the eventhouse will be copied to OneLake. This feature ensures that data, whether newly ingested or already present, becomes available for access through OneLake, making it easier for users to interact with and explore the data directly from OneLake file explorer.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 63 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-63-discussion-p1108465.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 63,
    "QuestionText": "You need to ensure that the data analysts can access the gold layer lakehouse.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Add the DataAnalyst group to the Viewer role for WorkspaceA.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Share the lakehouse with the DataAnalysts group and grant the Build reports on the default semantic model permission.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Share the lakehouse with the DataAnalysts group and grant the Read all SQL Endpoint data permission.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Share the lakehouse with the DataAnalysts group and grant the Read all Apache Spark permission."
    ],
    "SuggestedAnswer": "C",
    "ExplanationHtml": "Data Analysts\u0027 Access Requirements must only have read access to the Delta tables in the gold layer and not have access to the bronze and silver layers.\u003Cbr\u003EThe gold layer data is typically queried via SQL Endpoints. Granting the Read all SQL Endpoint data permission allows data analysts to query the data using familiar SQL-based tools while restricting access to the underlying files.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 64 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-64-discussion-p1120597.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 64,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a Fabric eventstream that loads data into a table named Bike_Location in a KQL database. The table contains the following columns:\u003Cbr\u003EYou need to apply transformation and filter logic to prepare the data for consumption. The solution must return data for a neighbourhood named Sands End when No_Bikes is at least 15. The results must be ordered by No_Bikes in ascending order.\u003Cbr\u003ESolution: You use the following code segment:\u003Cbr\u003E\u003Cimg src=\u0022images/f4dd60c3703c433e9b67c7e714027ce7_question_1.jpg\u0022\u003E\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E no"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "This code does not meet the goal because it uses order by, which is not valid in KQL. The correct term in KQL is sort by.\u003Cbr\u003ECorrect code should look like:\u003Cbr\u003E\u003Cimg src=\u0022images/f4dd60c3703c433e9b67c7e714027ce7_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/f4dd60c3703c433e9b67c7e714027ce7_question_1.jpg"
    ],
    "AnswerImages": [
      "images/f4dd60c3703c433e9b67c7e714027ce7_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 65 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-65-discussion-p1178075.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 65,
    "QuestionText": "You have a Fabric deployment pipeline that uses three workspaces named Dev, Test, and Prod.\u003Cbr\u003EYou need to deploy an eventhouse as part of the deployment process.\u003Cbr\u003EWhat should you use to add the eventhouse to the deployment process?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E GitHub Actions",
      "\u003Cstrong\u003EB.\u003C/strong\u003E a deployment pipeline",
      "\u003Cstrong\u003EC.\u003C/strong\u003E an Azure DevOps pipeline"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "A deployment pipeline in Fabric is designed to automate the process of deploying assets (such as reports, datasets, eventhouses, and other objects) between environments like Dev, Test, and Prod. Since you need to deploy an eventhouse as part of the deployment process, a deployment pipeline is the appropriate tool to move this asset through the different stages of your environment.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 65 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-65-discussion-p1129699.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 65,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a Fabric eventstream that loads data into a table named Bike_Location in a KQL database. The table contains the following columns:\u003Cbr\u003EYou need to apply transformation and filter logic to prepare the data for consumption. The solution must return data for a neighbourhood named Sands End when No_Bikes is at least 15. The results must be ordered by No_Bikes in ascending order.\u003Cbr\u003ESolution: You use the following code segment:\u003Cbr\u003E\u003Cimg src=\u0022images/67d96a8ffeba4c8998a7a8e1f4e28d33_question_1.jpg\u0022\u003E\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E no"
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "Filter Condition: It correctly filters rows where Neighbourhood is \u0022Sands End\u0022 and No_Bikes is greater than or equal to 15.\u003Cbr\u003ESorting: The sorting is explicitly done by No_Bikes in ascending order using sort by No_Bikes asc.\u003Cbr\u003EProjection: It projects the required columns (BikepointID, Street, Neighbourhood, No_Bikes, No_Empty_Docks, Timestamp), which minimizes the data returned for consumption.",
    "QuestionImages": [
      "images/67d96a8ffeba4c8998a7a8e1f4e28d33_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 66 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-66-discussion-p1129232.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 66,
    "QuestionText": "You are processing streaming data from an external data provider.\u003Cbr\u003EYou have the following code segment.\u003Cbr\u003E\u003Cimg src=\u0022images/64603e1d7b614d1cae6f698ea1cba808_question_1.jpg\u0022\u003E\u003Cbr\u003EFor each of the following statements, select Yes if the statement is true. Otherwise, select No.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/64603e1d7b614d1cae6f698ea1cba808_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/64603e1d7b614d1cae6f698ea1cba808_answer_1.jpg\u0022\u003E\u003Cbr\u003ETopic 2, Contoso, Ltd\u003Cbr\u003EOverview\u003Cbr\u003EThis is a case study. Case studies are not timed separately. You can use as much exam time as you would like to complete each case. However, there may be additional case studies and sections on this exam. You must manage your time to ensure that you are able to complete all questions included on this exam in the time provided.\u003Cbr\u003ETo answer the questions included in a case study, you will need to reference information that is provided in the case study. Case studies might contain exhibits and other resources that provide more information about the scenario that is described in the case study. Each question is independent of the other questions in this case study.\u003Cbr\u003EAt the end of this case study, a review screen will appear. This screen allows you to review your answers and to make changes before you move to the next section of the exam. After you begin a new section, you cannot return to this section.\u003Cbr\u003ETo start the case study\u003Cbr\u003ETo display the first question in this case study, click the Next button. Use the buttons in the left pane to explore the content of the case study before you answer the questions. Clicking these buttons displays information such as business requirements, existing environment, and problem statements. If the case study has an All Information tab, note that the information displayed is identical to the information displayed on the subsequent tabs. When you are ready to answer a question, click the Question button to return to the question.\u003Cbr\u003EOverview. Company Overview\u003Cbr\u003EContoso, Ltd. is an online retail company that wants to modernize its analytics platform by moving to Fabric. The company plans to begin using Fabric for marketing analytics.\u003Cbr\u003EOverview. IT Structure\u003Cbr\u003EThe company\u0027s IT department has a team of data analysts and a team of data engineers that use analytics systems.\u003Cbr\u003EThe data engineers perform the ingestion, transformation, and loading of data. They prefer to use Python or SQL to transform the data.\u003Cbr\u003EThe data analysts query data and create semantic models and reports. They are qualified to write queries in Power Query and T-SQL.\u003Cbr\u003EExisting Environment. Fabric\u003Cbr\u003EContoso has an F64 capacity named Cap1. All Fabric users are allowed to create items.\u003Cbr\u003EContoso has two workspaces named WorkspaceA and WorkspaceB that currently use Pro license mode.\u003Cbr\u003EExisting Environment. Source Systems\u003Cbr\u003EContoso has a point of sale (POS) system named POS1 that uses an instance of SQL Server on Azure Virtual Machines in the same Microsoft Entra tenant as Fabric. The host virtual machine is on a private virtual network that has public access blocked. POS1 contains all the sales transactions that were processed on the company\u0027s website.\u003Cbr\u003EThe company has a software as a service (SaaS) online marketing app named MAR1. MAR1 has seven entities. The entities contain data that relates to email open rates and interaction rates, as well as website interactions. The data can be exported from MAR1 by calling REST APIs. Each entity has a different endpoint.\u003Cbr\u003EContoso has been using MAR1 for one year. Data from prior years is stored in Parquet files in an Amazon Simple Storage Service (Amazon S3) bucket. There are 12 files that range in size from 300 MB to 900 MB and relate to email interactions.\u003Cbr\u003EExisting Environment. Product Data\u003Cbr\u003EPOS1 contains a product list and related data. The data comes from the following three tables:\u003Cbr\u003EIn the data, products are related to product subcategories, and subcategories are related to product categories.\u003Cbr\u003EExisting Environment. Azure\u003Cbr\u003EContoso has a Microsoft Entra tenant that has the following mail-enabled security groups:\u003Cbr\u003EContoso has an Azure subscription.\u003Cbr\u003EThe company has an existing Azure DevOps organization and creates a new project for repositories that relate to Fabric.\u003Cbr\u003EExisting Environment. User Problems\u003Cbr\u003EThe VP of marketing at Contoso requires analysis on the effectiveness of different types of email content. It typically takes a week to manually compile and analyze the data. Contoso wants to reduce the time to less than one day by using Fabric.\u003Cbr\u003EThe data engineering team has successfully exported data from MAR1. The team experiences transient connectivity errors, which causes the data exports to fail.\u003Cbr\u003ERequirements. Planned Changes\u003Cbr\u003EContoso plans to create the following two lakehouses:\u003Cbr\u003EAdditional items will be added to facilitate data ingestion and transformation.\u003Cbr\u003EContoso plans to use Azure Repos for source control in Fabric.\u003Cbr\u003ERequirements. Technical Requirements\u003Cbr\u003EThe new lakehouses must follow a medallion architecture by using the following three layers: bronze, silver, and gold. There will be extensive data cleansing required to populate the MAR1 data in the silver layer, including deduplication, the handling of missing values, and the standardizing of capitalization.\u003Cbr\u003EEach layer must be fully populated before moving on to the next layer. If any step in populating the lakehouses fails, an email must be sent to the data engineers.\u003Cbr\u003EData imports must run simultaneously, when possible.\u003Cbr\u003EThe use of email data from the Amazon S3 bucket must meet the following requirements:\u003Cbr\u003EItems that relate to data ingestion must meet the following requirements:\u003Cbr\u003ELakehouses, data pipelines, and notebooks must be stored in WorkspaceA. Semantic models, reports, and dataflows must be stored in WorkspaceB.\u003Cbr\u003EOnce a week, old files that are no longer referenced by a Delta table log must be removed.\u003Cbr\u003ERequirements. Data Transformation\u003Cbr\u003EIn the POS1 product data, ProductID values are unique. The product dimension in the gold layer must include only active products from product list. Active products are identified by an IsActive value of 1.\u003Cbr\u003ESome product categories and subcategories are NOT assigned to any product. They are NOT analytically relevant and must be omitted from the product dimension in the gold layer.\u003Cbr\u003ERequirements. Data Security\u003Cbr\u003ESecurity in Fabric must meet the following requirements:",
    "QuestionImages": [
      "images/64603e1d7b614d1cae6f698ea1cba808_question_1.jpg",
      "images/64603e1d7b614d1cae6f698ea1cba808_question_2.jpg"
    ],
    "AnswerImages": [
      "images/64603e1d7b614d1cae6f698ea1cba808_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 67 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-67-discussion-p1297427.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 67,
    "QuestionText": "You have a Fabric workspace that contains a warehouse named Warehouse1 Warehousel contains a table named DimCustomers. DimCustomers contains the following columns:\u003Cbr\u003E* CustomerName\u003Cbr\u003E* CustomerlD\u003Cbr\u003E* Birth Date\u003Cbr\u003E* Email\u003Cbr\u003EYou need to configure security to meet the following requirements:\u003Cbr\u003E* Birth Date in DimCustomer must be masked and display 1960-01-01\u003Cbr\u003E* Email in DimCustomer must be masked and display only the first leading character and the last five characters.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/386d4f4748d748d48ae3cf108b995924_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/386d4f4748d748d48ae3cf108b995924_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/386d4f4748d748d48ae3cf108b995924_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/386d4f4748d748d48ae3cf108b995924_question_1.jpg"
    ],
    "AnswerImages": [
      "images/386d4f4748d748d48ae3cf108b995924_answer_1.jpg",
      "images/386d4f4748d748d48ae3cf108b995924_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 67 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-67-discussion-p1148906.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 67,
    "QuestionText": "You have a Fabric workspace named Workspace1 that contains the items shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/4bb923f81db64554802120c41bb589cd_question_1.jpg\u0022\u003E\u003Cbr\u003EFor Model1, the Keep your Direct Lake data up to date option is disabled.\u003Cbr\u003EYou need to configure the execution of the items to meet the following requirements:\u003Cbr\u003EHow should you orchestrate each item? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/4bb923f81db64554802120c41bb589cd_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/4bb923f81db64554802120c41bb589cd_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/4bb923f81db64554802120c41bb589cd_question_1.jpg",
      "images/4bb923f81db64554802120c41bb589cd_question_2.jpg"
    ],
    "AnswerImages": [
      "images/4bb923f81db64554802120c41bb589cd_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 67 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-67-discussion-p1114965.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 67,
    "QuestionText": "You have a Fabric workspace that contains a semantic model named Model1.\u003Cbr\u003EYou need to dynamically execute and monitor the refresh progress of Model1.\u003Cbr\u003EWhat should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E dynamic management views in Microsoft SQL Server Management Studio",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Monitoring hub",
      "\u003Cstrong\u003EC.\u003C/strong\u003E dynamic management views in Azure Data Studio",
      "\u003Cstrong\u003ED.\u003C/strong\u003E a semantic link in a notebook"
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "Semantic models in Microsoft Fabric are part of Power BI datasets and require refreshes to stay updated with the latest data.\u003Cbr\u003EDynamically executing and monitoring the refresh progress requires a tool or approach that integrates with Fabric\u0027s capabilities for semantic models.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 68 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-68-discussion-p1279975.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 68,
    "QuestionText": "You have a Fabric workspace that contains a lakehouse named Lakehouse1. Lakehouse1 contains a table named Table 1. You need to ensure that a user named User 1 can view only specific rows in Table1. What should you do first?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Grant User1 the SELECT permission for Table1.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Create a security policy.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Create a security predicate.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Create a function."
    ],
    "SuggestedAnswer": "C",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 68 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-68-discussion-p1177567.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 68,
    "QuestionText": "You need to create the product dimension.\u003Cbr\u003EHow should you complete the Apache Spark SQL code? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/0e8291e6314d46178ba14b28e7941b3a_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/0e8291e6314d46178ba14b28e7941b3a_answer_1.jpg\u0022\u003E\u003Cbr\u003ETopic 2, Litware, Inc\u003Cbr\u003EOverview\u003Cbr\u003EThis is a case study. Case studies are not timed separately. You can use as much exam time as you would like to complete each case. However, there may be additional case studies and sections on this exam. You must manage your time to ensure that you are able to complete all questions included on this exam in the time provided.\u003Cbr\u003ETo answer the questions included in a case study, you will need to reference information that is provided in the case study. Case studies might contain exhibits and other resources that provide more information about the scenario that is described in the case study. Each question is independent of the other questions in this case study.\u003Cbr\u003EAt the end of this case study, a review screen will appear. This screen allows you to review your answers and to make changes before you move to the next section of the exam. After you begin a new section, you cannot return to this section.\u003Cbr\u003ETo start the case study\u003Cbr\u003ETo display the first question in this case study, click the Next button. Use the buttons in the left pane to explore the content of the case study before you answer the questions. Clicking these buttons displays information such as business requirements, existing environment, and problem statements. If the case study has an All Information tab, note that the information displayed is identical to the information displayed on the subsequent tabs. When you are ready to answer a question, click the Question button to return to the question.\u003Cbr\u003EOverview\u003Cbr\u003ELitware, Inc. is a publishing company that has an online bookstore and several retail bookstores worldwide. Litware also manages an online advertising business for the authors it represents.\u003Cbr\u003EExisting Environment. Fabric Environment\u003Cbr\u003ELitware has a Fabric workspace named Workspace1. High concurrency is enabled for Workspace1.\u003Cbr\u003EThe company has a data engineering team that uses Python for data processing.\u003Cbr\u003EExisting Environment. Data Processing\u003Cbr\u003EThe retail bookstores send sales data at the end of each business day, while the online bookstore constantly provides logs and sales data to a central enterprise resource planning (ERP) system.\u003Cbr\u003ELitware implements a medallion architecture by using the following three layers: bronze, silver, and gold. The sales data is ingested from the ERP system as Parquet files that land in the Files folder in a lakehouse. Notebooks are used to transform the files in a Delta table for the bronze and silver layers. The gold layer is in a warehouse that has V-Order disabled.\u003Cbr\u003ELitware has image files of book covers in Azure Blob Storage. The files are loaded into the Files folder.\u003Cbr\u003EExisting Environment. Sales Data\u003Cbr\u003EMonth-end sales data is processed on the first calendar day of each month. Data that is older than one month never changes.\u003Cbr\u003EIn the source system, the sales data refreshes every six hours starting at midnight each day.\u003Cbr\u003EThe sales data is captured in a Dataflow Gen1 dataflow. When the dataflow runs, new and historical data is captured. The dataflow captures the following fields of the source:\u003Cbr\u003ESales Date\u003Cbr\u003EAuthor\u003Cbr\u003EPrice\u003Cbr\u003EUnits\u003Cbr\u003ESKU\u003Cbr\u003EA table named AuthorSales stores the sales data that relates to each author. The table contains a column named AuthorEmail. Authors authenticate to a guest Fabric tenant by using their email address.\u003Cbr\u003EExisting Environment. Security Groups\u003Cbr\u003ELitware has the following security groups:\u003Cbr\u003ESales\u003Cbr\u003EFabric Admins\u003Cbr\u003EStreaming Admins\u003Cbr\u003EExisting Environment. Performance Issues\u003Cbr\u003EBusiness users perform ad-hoc queries against the warehouse. The business users indicate that reports against the warehouse sometimes run for two hours and fail to load as expected. Upon further investigation, the data engineering team receives the following error message when the reports fail to load: \u0022The SQL query failed while running.\u0022 The data engineering team wants to debug the issue and find queries that cause more than one failure.\u003Cbr\u003EWhen the authors have new book releases, there is often an increase in sales activity. This increase slows the data ingestion process.\u003Cbr\u003EThe company\u0027s sales team reports that during the last month, the sales data has NOT been up-to-date when they arrive at work in the morning.\u003Cbr\u003ERequirements. Planned Changes\u003Cbr\u003ELitware recently signed a contract to receive book reviews. The provider of the reviews exposes the data in Amazon Simple Storage Service (Amazon S3) buckets.\u003Cbr\u003ELitware plans to manage Search Engine Optimization (SEO) for the authors. The SEO data will be streamed from a REST API.\u003Cbr\u003ERequirements. Version Control\u003Cbr\u003ELitware plans to implement a version control solution in Fabric that will use GitHub integration and follow the principle of least privilege.\u003Cbr\u003ERequirements. Governance Requirements\u003Cbr\u003ETo control data platform costs, the data platform must use only Fabric services and items. Additional Azure resources must NOT be provisioned.\u003Cbr\u003ERequirements. Data Requirements\u003Cbr\u003ELitware identifies the following data requirements:\u003Cbr\u003EProcess the SEO data in near-real-time (NRT).\u003Cbr\u003EMake the book reviews available in the lakehouse without making a copy of the data.\u003Cbr\u003EWhen a new book cover image arrives in the Files folder, process the image as soon as possible.",
    "QuestionImages": [
      "images/0e8291e6314d46178ba14b28e7941b3a_question_1.jpg"
    ],
    "AnswerImages": [
      "images/0e8291e6314d46178ba14b28e7941b3a_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 69 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-69-discussion-p1115522.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 69,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a KQL database that contains two tables named Stream and Reference. Stream contains streaming data in the following format.\u003Cbr\u003E\u003Cimg src=\u0022images/645ac6e2281a41859d152dabd5821f5c_question_1.jpg\u0022\u003E\u003Cbr\u003EReference contains reference data in the following format.\u003Cbr\u003E\u003Cimg src=\u0022images/645ac6e2281a41859d152dabd5821f5c_question_2.jpg\u0022\u003E\u003Cbr\u003EBoth tables contain millions of rows.\u003Cbr\u003EYou have the following KQL queryset.\u003Cbr\u003E\u003Cimg src=\u0022images/645ac6e2281a41859d152dabd5821f5c_question_3.jpg\u0022\u003E\u003Cbr\u003EYou need to reduce how long it takes to run the KQL queryset.\u003Cbr\u003ESolution: You change the join type to kind=outer.\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E No"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "An outer join will include unmatched rows from both tables, increasing the dataset size and processing time. It does not improve query performance.",
    "QuestionImages": [
      "images/645ac6e2281a41859d152dabd5821f5c_question_1.jpg",
      "images/645ac6e2281a41859d152dabd5821f5c_question_2.jpg",
      "images/645ac6e2281a41859d152dabd5821f5c_question_3.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 71 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-71-discussion-p1192335.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 71,
    "QuestionText": "You are building a data loading pattern by using a Fabric data pipeline. The source is an Azure SQL database that contains 25 tables. The destination is a lakehouse.\u003Cbr\u003EIn a warehouse, you create a control table named Control.Object as shown in the exhibit. (Click the Exhibit tab.) You need to build a data pipeline that will support the dynamic ingestion of the tables listed in the control table by using a single execution.\u003Cbr\u003EWhich three actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.\u003Cbr\u003E\u003Cimg src=\u0022images/a9fa53126f994c8b9320d0bb784c4a89_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/a9fa53126f994c8b9320d0bb784c4a89_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/a9fa53126f994c8b9320d0bb784c4a89_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/a9fa53126f994c8b9320d0bb784c4a89_question_1.jpg"
    ],
    "AnswerImages": [
      "images/a9fa53126f994c8b9320d0bb784c4a89_answer_1.jpg",
      "images/a9fa53126f994c8b9320d0bb784c4a89_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 71 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-71-discussion-p1149352.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 71,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou need to troubleshoot the ad-hoc query issue.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/a25cd7fed8094272ad4266935702063c_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/a25cd7fed8094272ad4266935702063c_answer_1.jpg\u0022\u003E\u003Cbr\u003E\u003Cimg src=\u0022images/a25cd7fed8094272ad4266935702063c_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/a25cd7fed8094272ad4266935702063c_question_1.jpg"
    ],
    "AnswerImages": [
      "images/a25cd7fed8094272ad4266935702063c_answer_1.jpg",
      "images/a25cd7fed8094272ad4266935702063c_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 72 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-72-discussion-p1169823.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 72,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou have a Fabric workspace that contains two lakehouses named Lakehouse1 and Lakehouse2. Lakehouse1 contains staging data in a Delta table named Orderlines. Lakehouse2 contains a Type 2 slowly changing dimension (SCD) dimension table named Dim_Customer.\u003Cbr\u003EYou need to build a query that will combine data from Orderlines and Dim_Customer to create a new fact table named Fact_Orders. The new table must meet the following requirements:\u003Cbr\u003EEnable the analysis of customer orders based on historical attributes.\u003Cbr\u003EEnable the analysis of customer orders based on the current attributes.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/a6d7bf1be634460db99aa006b9b7ca76_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/a6d7bf1be634460db99aa006b9b7ca76_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/a6d7bf1be634460db99aa006b9b7ca76_question_1.jpg"
    ],
    "AnswerImages": [
      "images/a6d7bf1be634460db99aa006b9b7ca76_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 74 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-74-discussion-p1195659.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 74,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou have a Fabric workspace named Workspace1_DEV that contains the following items:\u003Cbr\u003E10 reports\u003Cbr\u003EFour notebooks\u003Cbr\u003EThree lakehouses\u003Cbr\u003ETwo data pipelines\u003Cbr\u003ETwo Dataflow Gen1 dataflows\u003Cbr\u003EThree Dataflow Gen2 dataflows\u003Cbr\u003EFive semantic models that each has a scheduled refresh policy\u003Cbr\u003EYou create a deployment pipeline named Pipeline1 to move items from Workspace1_DEV to a new workspace named Workspace1_TEST.\u003Cbr\u003EYou deploy all the items from Workspace1_DEV to Workspace1_TEST.\u003Cbr\u003EFor each of the following statements, select Yes if the statement is true. Otherwise, select No.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/41829b53e04a4caab4d1d19a7e75e59b_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/41829b53e04a4caab4d1d19a7e75e59b_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/41829b53e04a4caab4d1d19a7e75e59b_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/41829b53e04a4caab4d1d19a7e75e59b_question_1.jpg"
    ],
    "AnswerImages": [
      "images/41829b53e04a4caab4d1d19a7e75e59b_answer_1.jpg",
      "images/41829b53e04a4caab4d1d19a7e75e59b_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 75 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-75-discussion-p1308212.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 75,
    "QuestionText": "You have a Fabric workspace named Workspace1 that uses version control. Workspace! and Azure DevOps are integrated.\u003Cbr\u003EIn Azure DevOps. developers create a branch named Branch1 to test extract, transform, and load (ETL) updates.\u003Cbr\u003EYou need to connect Workspace1 to Branch1. The solution must ensure that all the existing content in Branch1 is available in Workspace1.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E From Azure DevOps, merge the contents of the main branch into Branch1.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E From Workspace1. select Source control, select Current branch, select Branch1, and then select Commit",
      "\u003Cstrong\u003EC.\u003C/strong\u003E From Workspace1, select Source control, and then select Branch out to new workspace",
      "\u003Cstrong\u003ED.\u003C/strong\u003E From Workspace1. select Source control, and then select Sync"
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 75 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-75-discussion-p1301282.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 75,
    "QuestionText": "You need to recommend a method to populate the POS1 data to the lakehouse medallion layers.\u003Cbr\u003EWhat should you recommend for each layer? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/afc8a7415abb469aa80e91ef2f41a500_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/afc8a7415abb469aa80e91ef2f41a500_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003EA screenshot of a computer Description automatically generated\u003Cbr\u003E\u003Cimg src=\u0022images/afc8a7415abb469aa80e91ef2f41a500_answer_2.jpg\u0022\u003E\u003Cbr\u003EBronze Layer: A pipeline Copy activity\u003Cbr\u003EThe bronze layer is used to store raw, unprocessed data. The requirements specify that no transformations should be applied before landing the data in this layer. Using a pipeline Copy activity ensures minimal development effort, built-in connectors, and the ability to ingest the data directly into the Delta format in the bronze layer.\u003Cbr\u003ESilver Layer: A notebook\u003Cbr\u003EThe silver layer involves extensive data cleansing (deduplication, handling missing values, and standardizing capitalization). A notebook provides the flexibility to implement complex transformations and is well-suited for this task.\u003Cbr\u003ETopic 2, Litware, IncCase Study\u003Cbr\u003EThis is a case study. Case studies are not timed separately. You can use as much exam time as you would like to complete each case. However, there may be additional case studies and sections on this exam. You must manage your time to ensure that you are able to complete all questions included on this exam in the time provided.\u003Cbr\u003ETo answer the questions included in a case study, you will need to reference information that is provided in the case study. Case studies might contain exhibits and other resources that provide more information about the scenario that is described in the case study. Each question is independent of the other questions in this case study.\u003Cbr\u003EAt the end of this case study, a review screen will appear. This screen allows you to review your answers and to make changes before you move to the next section of the exam. After you begin a new section, you cannot return to this section.\u003Cbr\u003ETo start the case study\u003Cbr\u003ETo display the first question in this case study, click the Next button. Use the buttons in the left pane to explore the content of the case study before you answer the questions. Clicking these buttons displays information such as business requirements, existing environment, and problem statements. If the case study has an All Information tab, note that the information displayed is identical to the information displayed on the subsequent tabs. When you are ready to answer a question, click the Question button to return to the question.\u003Cbr\u003EOverview\u003Cbr\u003ELitware, Inc. is a publishing company that has an online bookstore and several retail bookstores worldwide.\u003Cbr\u003ELitware also manages an online advertising business for the authors it represents.\u003Cbr\u003EExisting Environment. Fabric Environment\u003Cbr\u003ELitware has a Fabric workspace named Workspace1. High concurrency is enabled for Workspace1.\u003Cbr\u003EThe company has a data engineering team that uses Python for data processing.\u003Cbr\u003EExisting Environment. Data Processing\u003Cbr\u003EThe retail bookstores send sales data at the end of each business day, while the online bookstore constantly provides logs and sales data to a central enterprise resource planning (ERP) system.\u003Cbr\u003ELitware implements a medallion architecture by using the following three layers: bronze, silver, and gold. The sales data is ingested from the ERP system as Parquet files that land in the Files folder in a lakehouse.\u003Cbr\u003ENotebooks are used to transform the files in a Delta table for the bronze and silver layers. The gold layer is in a warehouse that has V-Order disabled.\u003Cbr\u003ELitware has image files of book covers in Azure Blob Storage. The files are loaded into the Files folder.\u003Cbr\u003EExisting Environment. Sales Data\u003Cbr\u003EMonth-end sales data is processed on the first calendar day of each month. Data that is older than one month never changes.\u003Cbr\u003EIn the source system, the sales data refreshes every six hours starting at midnight each day.\u003Cbr\u003EThe sales data is captured in a Dataflow Gen1 dataflow. When the dataflow runs, new and historical data is captured. The dataflow captures the following fields of the source:\u003Cbr\u003ESales Date\u003Cbr\u003EAuthor\u003Cbr\u003EPrice\u003Cbr\u003EUnits\u003Cbr\u003ESKU\u003Cbr\u003EA table named AuthorSales stores the sales data that relates to each author. The table contains a column named AuthorEmail. Authors authenticate to a guest Fabric tenant by using their email address.\u003Cbr\u003EExisting Environment. Security Groups\u003Cbr\u003ELitware has the following security groups:\u003Cbr\u003ESales\u003Cbr\u003EFabric Admins\u003Cbr\u003EStreaming Admins\u003Cbr\u003EExisting Environment. Performance Issues\u003Cbr\u003EBusiness users perform ad-hoc queries against the warehouse. The business users indicate that reports against the warehouse sometimes run for two hours and fail to load as expected. Upon further investigation, the data engineering team receives the following error message when the reports fail to load: \u0022The SQL query failed while running.\u0022 The data engineering team wants to debug the issue and find queries that cause more than one failure.\u003Cbr\u003EWhen the authors have new book releases, there is often an increase in sales activity. This increase slows the data ingestion process.\u003Cbr\u003EThe company\u0027s sales team reports that during the last month, the sales data has NOT been up-to-date when they arrive at work in the morning.\u003Cbr\u003ERequirements. Planned Changes\u003Cbr\u003ELitware recently signed a contract to receive book reviews. The provider of the reviews exposes the data in Amazon Simple Storage Service (Amazon S3) buckets.\u003Cbr\u003ELitware plans to manage Search Engine Optimization (SEO) for the authors. The SEO data will be streamed from a REST API.\u003Cbr\u003ERequirements. Version Control\u003Cbr\u003ELitware plans to implement a version control solution in Fabric that will use GitHub integration and follow the principle of least privilege.\u003Cbr\u003ERequirements. Governance Requirements\u003Cbr\u003ETo control data platform costs, the data platform must use only Fabric services and items. Additional Azure resources must NOT be provisioned.\u003Cbr\u003ERequirements. Data Requirements\u003Cbr\u003ELitware identifies the following data requirements:\u003Cbr\u003EProcess the SEO data in near-real-time (NRT).\u003Cbr\u003EMake the book reviews available in the lakehouse without making a copy of the data.\u003Cbr\u003EWhen a new book cover image arrives in the Files folder, process the image as soon as possible.",
    "QuestionImages": [
      "images/afc8a7415abb469aa80e91ef2f41a500_question_1.jpg"
    ],
    "AnswerImages": [
      "images/afc8a7415abb469aa80e91ef2f41a500_answer_1.jpg",
      "images/afc8a7415abb469aa80e91ef2f41a500_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 76 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-76-discussion-p1206872.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 76,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou have a Fabric workspace.\u003Cbr\u003EYou are debugging a statement and discover the following issues:\u003Cbr\u003ESometimes, the statement fails to return all the expected rows.\u003Cbr\u003EThe PurchaseDate output column is NOT in the expected format of mmm dd, yy.\u003Cbr\u003EYou need to resolve the issues. The solution must ensure that the data types of the results are retained. The results can contain blank cells.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/70fca4b642004b65a213200b681fd0f3_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/70fca4b642004b65a213200b681fd0f3_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/70fca4b642004b65a213200b681fd0f3_answer_2.jpg\u0022\u003E\u003Cbr\u003ETopic 1, Litware, IncCase Study\u003Cbr\u003EThis is a case study. Case studies are not timed separately. You can use as much exam time as you would like to complete each case. However, there may be additional case studies and sections on this exam. You must manage your time to ensure that you are able to complete all questions included on this exam in the time provided.\u003Cbr\u003ETo answer the questions included in a case study, you will need to reference information that is provided in the case study. Case studies might contain exhibits and other resources that provide more information about the scenario that is described in the case study. Each question is independent of the other questions in this case study.\u003Cbr\u003EAt the end of this case study, a review screen will appear. This screen allows you to review your answers and to make changes before you move to the next section of the exam. After you begin a new section, you cannot return to this section.\u003Cbr\u003ETo start the case study\u003Cbr\u003ETo display the first question in this case study, click the Next button. Use the buttons in the left pane to explore the content of the case study before you answer the questions. Clicking these buttons displays information such as business requirements, existing environment, and problem statements. If the case study has an All Information tab, note that the information displayed is identical to the information displayed on the subsequent tabs. When you are ready to answer a question, click the Question button to return to the question.\u003Cbr\u003EOverview\u003Cbr\u003ELitware, Inc. is a publishing company that has an online bookstore and several retail bookstores worldwide.\u003Cbr\u003ELitware also manages an online advertising business for the authors it represents.\u003Cbr\u003EExisting Environment. Fabric Environment\u003Cbr\u003ELitware has a Fabric workspace named Workspace1. High concurrency is enabled for Workspace1.\u003Cbr\u003EThe company has a data engineering team that uses Python for data processing.\u003Cbr\u003EExisting Environment. Data Processing\u003Cbr\u003EThe retail bookstores send sales data at the end of each business day, while the online bookstore constantly provides logs and sales data to a central enterprise resource planning (ERP) system.\u003Cbr\u003ELitware implements a medallion architecture by using the following three layers: bronze, silver, and gold. The sales data is ingested from the ERP system as Parquet files that land in the Files folder in a lakehouse.\u003Cbr\u003ENotebooks are used to transform the files in a Delta table for the bronze and silver layers. The gold layer is in a warehouse that has V-Order disabled.\u003Cbr\u003ELitware has image files of book covers in Azure Blob Storage. The files are loaded into the Files folder.\u003Cbr\u003EExisting Environment. Sales Data\u003Cbr\u003EMonth-end sales data is processed on the first calendar day of each month. Data that is older than one month never changes.\u003Cbr\u003EIn the source system, the sales data refreshes every six hours starting at midnight each day.\u003Cbr\u003EThe sales data is captured in a Dataflow Gen1 dataflow. When the dataflow runs, new and historical data is captured. The dataflow captures the following fields of the source:\u003Cbr\u003ESales Date\u003Cbr\u003EAuthor\u003Cbr\u003EPrice\u003Cbr\u003EUnits\u003Cbr\u003ESKU\u003Cbr\u003EA table named AuthorSales stores the sales data that relates to each author. The table contains a column named AuthorEmail. Authors authenticate to a guest Fabric tenant by using their email address.\u003Cbr\u003EExisting Environment. Security Groups\u003Cbr\u003ELitware has the following security groups:\u003Cbr\u003ESales\u003Cbr\u003EFabric Admins\u003Cbr\u003EStreaming Admins\u003Cbr\u003EExisting Environment. Performance Issues\u003Cbr\u003EBusiness users perform ad-hoc queries against the warehouse. The business users indicate that reports against the warehouse sometimes run for two hours and fail to load as expected. Upon further investigation, the data engineering team receives the following error message when the reports fail to load: \u0022The SQL query failed while running.\u0022 The data engineering team wants to debug the issue and find queries that cause more than one failure.\u003Cbr\u003EWhen the authors have new book releases, there is often an increase in sales activity. This increase slows the data ingestion process.\u003Cbr\u003EThe company\u0027s sales team reports that during the last month, the sales data has NOT been up-to-date when they arrive at work in the morning.\u003Cbr\u003ERequirements. Planned Changes\u003Cbr\u003ELitware recently signed a contract to receive book reviews. The provider of the reviews exposes the data in Amazon Simple Storage Service (Amazon S3) buckets.\u003Cbr\u003ELitware plans to manage Search Engine Optimization (SEO) for the authors. The SEO data will be streamed from a REST API.\u003Cbr\u003ERequirements. Version Control\u003Cbr\u003ELitware plans to implement a version control solution in Fabric that will use GitHub integration and follow the principle of least privilege.\u003Cbr\u003ERequirements. Governance Requirements\u003Cbr\u003ETo control data platform costs, the data platform must use only Fabric services and items. Additional Azure resources must NOT be provisioned.\u003Cbr\u003ERequirements. Data Requirements\u003Cbr\u003ELitware identifies the following data requirements:\u003Cbr\u003EProcess the SEO data in near-real-time (NRT).\u003Cbr\u003EMake the book reviews available in the lakehouse without making a copy of the data.\u003Cbr\u003EWhen a new book cover image arrives in the Files folder, process the image as soon as possible.",
    "QuestionImages": [
      "images/70fca4b642004b65a213200b681fd0f3_question_1.jpg"
    ],
    "AnswerImages": [
      "images/70fca4b642004b65a213200b681fd0f3_answer_1.jpg",
      "images/70fca4b642004b65a213200b681fd0f3_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 78 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-78-discussion-p1134218.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 78,
    "QuestionText": "You have a Fabric workspace that contains a lakehouse named Lakehouse1. Data is ingested into Lakehouse1 as one flat table. The table contains the following columns.\u003Cbr\u003E\u003Cimg src=\u0022images/9870b138bd90490991e7eaf52cf551f0_question_1.jpg\u0022\u003E\u003Cbr\u003EYou plan to load the data into a dimensional model and implement a star schema. From the original flat table, you create two tables named FactSales and DimProduct. You will track changes in DimProduct.\u003Cbr\u003EYou need to prepare the data.\u003Cbr\u003EWhich three columns should you include in the DimProduct table? Each correct answer presents part of the solution.\u003Cbr\u003ENOTE: Each correct selection is worth one point.",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Date",
      "\u003Cstrong\u003EB.\u003C/strong\u003E ProductName",
      "\u003Cstrong\u003EC.\u003C/strong\u003E ProductColor",
      "\u003Cstrong\u003ED.\u003C/strong\u003E TransactionID",
      "\u003Cstrong\u003EE.\u003C/strong\u003E SalesAmount",
      "\u003Cstrong\u003EF.\u003C/strong\u003E ProductID"
    ],
    "SuggestedAnswer": "B,C,F",
    "ExplanationHtml": "In a star schema, the DimProduct table serves as a dimension table that contains descriptive attributes about products. It will provide context for the FactSales table, which contains transactional data. The following columns should be included in the DimProduct table:\u003Cbr\u003EProductName: The ProductName is an important descriptive attribute of the product, which is needed for analysis and reporting in a dimensional model.\u003Cbr\u003EProductColor: ProductColor is another descriptive attribute of the product. In a star schema, it makes sense to include attributes like color in the dimension table to help categorize products in the analysis.\u003Cbr\u003EProductID: ProductID is the primary key for the DimProduct table, which will be used to join the FactSales table to the product dimension. It\u0027s essential for uniquely identifying each product in the model.",
    "QuestionImages": [
      "images/9870b138bd90490991e7eaf52cf551f0_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 79 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-79-discussion-p1209145.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 79,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a KQL database that contains two tables named Stream and Reference. Stream contains streaming data in the following format.\u003Cbr\u003E\u003Cimg src=\u0022images/331951716b6248d4b2880ed66d50ad08_question_1.jpg\u0022\u003E\u003Cbr\u003EReference contains reference data in the following format.\u003Cbr\u003E\u003Cimg src=\u0022images/331951716b6248d4b2880ed66d50ad08_question_2.jpg\u0022\u003E\u003Cbr\u003EBoth tables contain millions of rows.\u003Cbr\u003EYou have the following KQL queryset.\u003Cbr\u003E\u003Cimg src=\u0022images/331951716b6248d4b2880ed66d50ad08_question_3.jpg\u0022\u003E\u003Cbr\u003EYou need to reduce how long it takes to run the KQL queryset.\u003Cbr\u003ESolution: You change the join type to kind=outer.\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E No"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "An outer join will include unmatched rows from both tables, increasing the dataset size and processing time.\u003Cbr\u003EIt does not improve query performance.",
    "QuestionImages": [
      "images/331951716b6248d4b2880ed66d50ad08_question_1.jpg",
      "images/331951716b6248d4b2880ed66d50ad08_question_2.jpg",
      "images/331951716b6248d4b2880ed66d50ad08_question_3.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 79 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-79-discussion-p1191249.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 79,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou have a Fabric workspace that contains a warehouse named Warehouse1. Warehouse1 contains the following tables and columns.\u003Cbr\u003E\u003Cimg src=\u0022images/35361f4e21ba41b89eae0ad5597215ed_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to denormalize the tables and include the ContractType and StartDate columns in the Employee table. The solution must meet the following requirements:\u003Cbr\u003EEnsure that the StartDate column is of the date data type.\u003Cbr\u003EEnsure that all the rows from the Employee table are preserved and include any matching rows from the Contract table.\u003Cbr\u003EEnsure that the result set displays the total number of employees per contract type for all the contract types that have more than two employees.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/35361f4e21ba41b89eae0ad5597215ed_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/35361f4e21ba41b89eae0ad5597215ed_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/35361f4e21ba41b89eae0ad5597215ed_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/35361f4e21ba41b89eae0ad5597215ed_question_1.jpg",
      "images/35361f4e21ba41b89eae0ad5597215ed_question_2.jpg"
    ],
    "AnswerImages": [
      "images/35361f4e21ba41b89eae0ad5597215ed_answer_1.jpg",
      "images/35361f4e21ba41b89eae0ad5597215ed_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 81 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-81-discussion-p1304872.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 81,
    "QuestionText": "You have a Fabric warehouse named Warehouse1 that contains a table named Table1. Table 1 has a column named EmailAddress. All users have access to Warehouse1.\u003Cbr\u003EYou need to configure dynamic data masking for the EmailAddress column. The solution must meet the following requirements:\u003Cbr\u003E* The solution must NOT change the data in Warehouse1.\u003Cbr\u003E* The solution must NOT require changes to the queries that access Table1.\u003Cbr\u003E* The solution must NOT require changes to the security or permissions granted to Warehouse1.\u003Cbr\u003EWhat should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E a dynamic management view (DMV)",
      "\u003Cstrong\u003EB.\u003C/strong\u003E a Data Definition Language (DDL) statement",
      "\u003Cstrong\u003EC.\u003C/strong\u003E a Data Manipulation Language (DML) statement",
      "\u003Cstrong\u003ED.\u003C/strong\u003E a Data Control Language (DCL) statement"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 81 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-81-discussion-p1187277.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 81,
    "QuestionText": "You have a Fabric workspace that contains a warehouse named Warehouse!. Warehousel contains a table named DimCustomers. DimCustomers contains the following columns:\u003Cbr\u003E* CustomerName\u003Cbr\u003E* CustomerlD\u003Cbr\u003E* BirthDate\u003Cbr\u003E* Email\u003Cbr\u003EYou need to configure security to meet the following requirements:\u003Cbr\u003E* BirthDate in DimCustomer must be masked and display 1900-01-01.\u003Cbr\u003E* Email in DimCustomer must be masked and display only the first leading character and the last five characters.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area. NOTE:\u003Cbr\u003EEach correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/16c2140a5e9c4854bac5586cfce0851c_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/16c2140a5e9c4854bac5586cfce0851c_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/16c2140a5e9c4854bac5586cfce0851c_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/16c2140a5e9c4854bac5586cfce0851c_question_1.jpg"
    ],
    "AnswerImages": [
      "images/16c2140a5e9c4854bac5586cfce0851c_answer_1.jpg",
      "images/16c2140a5e9c4854bac5586cfce0851c_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 81 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-81-discussion-p1178514.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 81,
    "QuestionText": "You have a Fabric workspace that contains an eventhouse and a KQL database named Database1. Database1 has the following:\u003Cbr\u003EA table named Table1\u003Cbr\u003EA table named Table2\u003Cbr\u003EAn update policy named Policy1\u003Cbr\u003EPolicy1 sends data from Table1 to Table2.\u003Cbr\u003EThe following is a sample of the data in Table2.\u003Cbr\u003E\u003Cimg src=\u0022images/699f9f8aa4cb419293e9b203037a8ae1_question_1.jpg\u0022\u003E\u003Cbr\u003ERecently, the following actions were performed on Table1:\u003Cbr\u003EAn additional element named temperature was added to the StreamData column.\u003Cbr\u003EThe data type of the Timestamp column was changed to date.\u003Cbr\u003EThe data type of the DeviceId column was changed to string.\u003Cbr\u003EYou plan to load additional records to Table2.\u003Cbr\u003EWhich two records will load from Table1 to Table2? Each correct answer presents a complete solution.\u003Cbr\u003ENOTE: Each correct selection is worth one point.",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E \u003Cimg src=\u0022images/699f9f8aa4cb419293e9b203037a8ae1_option_1.jpg\u0022\u003E",
      "\u003Cstrong\u003EB.\u003C/strong\u003E \u003Cimg src=\u0022images/699f9f8aa4cb419293e9b203037a8ae1_option_2.jpg\u0022\u003E",
      "\u003Cstrong\u003EC.\u003C/strong\u003E \u003Cimg src=\u0022images/699f9f8aa4cb419293e9b203037a8ae1_option_3.jpg\u0022\u003E",
      "\u003Cstrong\u003ED.\u003C/strong\u003E \u003Cimg src=\u0022images/699f9f8aa4cb419293e9b203037a8ae1_option_4.jpg\u0022\u003E"
    ],
    "SuggestedAnswer": "B,D",
    "ExplanationHtml": "Changes to Table1 Structure:\u003Cbr\u003EStreamData column: An additional temperature element was added.\u003Cbr\u003ETimestamp column: Data type changed from datetime to date.\u003Cbr\u003EDeviceId column: Data type changed from guid to string.\u003Cbr\u003EImpact of Changes:\u003Cbr\u003EOnly records that comply with Table2\u0027s structure will load.\u003Cbr\u003ERecords that deviate from Table2\u0027s column data types or structure will be rejected.\u003Cbr\u003ERecord B:\u003Cbr\u003ETimestamp: Matches Table2 (datetime format).\u003Cbr\u003EDeviceId: Matches Table2 (guid format).\u003Cbr\u003EStreamData: Contains only the index and eventid, which matches Table2.\u003Cbr\u003EAccepted because it fully matches Table2\u0027s structure and data types.\u003Cbr\u003ERecord D:\u003Cbr\u003ETimestamp: Matches Table2 (datetime format).\u003Cbr\u003EDeviceId: Matches Table2 (guid format).\u003Cbr\u003EStreamData: Matches Table2\u0027s structure.\u003Cbr\u003EAccepted because it fully matches Table2\u0027s structure and data types.",
    "QuestionImages": [
      "images/699f9f8aa4cb419293e9b203037a8ae1_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": [
      "images/699f9f8aa4cb419293e9b203037a8ae1_option_1.jpg",
      "images/699f9f8aa4cb419293e9b203037a8ae1_option_2.jpg",
      "images/699f9f8aa4cb419293e9b203037a8ae1_option_3.jpg",
      "images/699f9f8aa4cb419293e9b203037a8ae1_option_4.jpg"
    ]
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 81 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-81-discussion-p1141405.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 81,
    "QuestionText": "You have a Fabric workspace that contains a lakehouse named Lakehouse1.\u003Cbr\u003EIn an external data source, you have data files that are 500 GB each. A new file is added every day.\u003Cbr\u003EYou need to ingest the data into Lakehouse1 without applying any transformations. The solution must meet the following requirements Trigger the process when a new file is added.\u003Cbr\u003EProvide the highest throughput.\u003Cbr\u003EWhich type of item should you use to ingest the data?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Data pipeline",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Environment",
      "\u003Cstrong\u003EC.\u003C/strong\u003E KQL queryset",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Dataflow Gen2"
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "To efficiently ingest large data files (500 GB each) into Lakehouse1 with high throughput and trigger the process when a new file is added, a Data pipeline is the most suitable solution. Data pipelines in Fabric are ideal for orchestrating data movement and can be configured to automatically trigger based on file arrivals or other events. This solution meets both requirements: ingesting the data without transformations (since you just need to copy the data) and triggering the process when new files are added.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 82 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-82-discussion-p1212366.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 82,
    "QuestionText": "You have a Fabric workspace named Workspace1 that contains a data pipeline named Pipeline1 and a lakehouse named Lakehouse1.\u003Cbr\u003EYou have a deployment pipeline named deployPipeline1 that deploys Workspace1 to Workspace2.\u003Cbr\u003EYou restructure Workspace1 by adding a folder named Folder1 and moving Pipeline1 to Folder1.\u003Cbr\u003EYou use deployPipeline1 to deploy Workspace1 to Workspace2.\u003Cbr\u003EWhat occurs to Workspace2?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Only Folder1 is created and Pipeline1 moves to Folder1.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Folder1 is created, and Pipeline1 and Lakehouse1 move to Folder1.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Folder1 is created, Pipeline1 moves to Folder1, and Lakehouse1 is deployed.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Only Pipeline1 and Lakehouse1 are deployed."
    ],
    "SuggestedAnswer": "C",
    "ExplanationHtml": "When you restructure Workspace1 by adding a new folder (Folder1) and moving Pipeline1 into it, deployPipeline1 will deploy the entire structure of Workspace1 to Workspace2, preserving the changes made in Workspace1. This includes:\u003Cbr\u003EFolder1 will be created in Workspace2, mirroring the structure in Workspace1.\u003Cbr\u003EPipeline1 will be moved into Folder1 in Workspace2, maintaining the same folder structure.\u003Cbr\u003ELakehouse1 will be deployed to Workspace2 as it exists in Workspace1.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 82 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-82-discussion-p1174198.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 82,
    "QuestionText": "DRAG DROP\u003Cbr\u003EYou have a Fabric eventhouse that contains a KQL database. The database contains a table named TaxiData.\u003Cbr\u003EThe following is a sample of the data in TaxiData.\u003Cbr\u003E\u003Cimg src=\u0022images/05dcf37fd2d4426b9c33594f6d11c25a_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to build two KQL queries. The solution must meet the following requirements:\u003Cbr\u003EOne of the queries must partition RunningTotalAmount by VendorID.\u003Cbr\u003EThe other query must create a column named FirstPickupDateTime that shows the first value of each hour from tpep_pickup_datetime partitioned by payment_type.\u003Cbr\u003EHow should you complete each query? To answer, drag the appropriate values the correct targets. Each value may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/05dcf37fd2d4426b9c33594f6d11c25a_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/05dcf37fd2d4426b9c33594f6d11c25a_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/05dcf37fd2d4426b9c33594f6d11c25a_answer_2.jpg\u0022\u003E\u003Cbr\u003EPartition the RunningTotalAmount by VendorID. - Row_cumsum\u003Cbr\u003EThe Row_cumsum function computes the cumulative sum of a column while optionally restarting the accumulation based on a condition. In this case, it calculates the cumulative sum of total_amount for each VendorID, restarting when the VendorID changes (VendorID != prev(VendorID)).\u003Cbr\u003E\u003Cimg src=\u0022images/05dcf37fd2d4426b9c33594f6d11c25a_answer_3.jpg\u0022\u003E\u003Cbr\u003ECreate a column FirstPickupDateTime that shows the first value of each hour from tpep_pickup_datetime, partitioned by payment_type - Row_window_session\u003Cbr\u003E\u003Cimg src=\u0022images/05dcf37fd2d4426b9c33594f6d11c25a_answer_4.jpg\u0022\u003E",
    "QuestionImages": [
      "images/05dcf37fd2d4426b9c33594f6d11c25a_question_1.jpg",
      "images/05dcf37fd2d4426b9c33594f6d11c25a_question_2.jpg"
    ],
    "AnswerImages": [
      "images/05dcf37fd2d4426b9c33594f6d11c25a_answer_1.jpg",
      "images/05dcf37fd2d4426b9c33594f6d11c25a_answer_2.jpg",
      "images/05dcf37fd2d4426b9c33594f6d11c25a_answer_3.jpg",
      "images/05dcf37fd2d4426b9c33594f6d11c25a_answer_4.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 83 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-83-discussion-p1156973.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 83,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a Fabric eventstream that loads data into a table named Bike_Location in a KQL database. The table contains the following columns:\u003Cbr\u003EBikepointID\u003Cbr\u003EStreet\u003Cbr\u003ENeighbourhood\u003Cbr\u003ENo_Bikes\u003Cbr\u003ENo_Empty_Docks\u003Cbr\u003ETimestamp\u003Cbr\u003EYou need to apply transformation and filter logic to prepare the data for consumption. The solution must return data for a neighbourhood named Sands End when No_Bikes is at least 15. The results must be ordered by No_Bikes in ascending order.\u003Cbr\u003ESolution: You use the following code segment:\u003Cbr\u003E\u003Cimg src=\u0022images/54c9a5f4273a4a06b80fee1805f3ba08_question_1.jpg\u0022\u003E\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E no"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "This code does not meet the goal because it uses sort by without specifying the order, which defaults to ascending, but explicitly mentioning asc improves clarity.\u003Cbr\u003ECorrect code should look like:\u003Cbr\u003E\u003Cimg src=\u0022images/54c9a5f4273a4a06b80fee1805f3ba08_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/54c9a5f4273a4a06b80fee1805f3ba08_question_1.jpg"
    ],
    "AnswerImages": [
      "images/54c9a5f4273a4a06b80fee1805f3ba08_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 84 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-84-discussion-p1193629.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 84,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a Fabric eventstream that loads data into a table named Bike_Location in a KQL database. The table contains the following columns:\u003Cbr\u003EBikepointID\u003Cbr\u003EStreet\u003Cbr\u003ENeighbourhood\u003Cbr\u003ENo_Bikes\u003Cbr\u003ENo_Empty_Docks\u003Cbr\u003ETimestamp\u003Cbr\u003EYou need to apply transformation and filter logic to prepare the data for consumption. The solution must return data for a neighbourhood named Sands End when No_Bikes is at least 15. The results must be ordered by No_Bikes in ascending order.\u003Cbr\u003ESolution: You use the following code segment:\u003Cbr\u003E\u003Cimg src=\u0022images/206b3225d8fb468f8b2a94c3032d7b73_question_1.jpg\u0022\u003E\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E no"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "This code does not meet the goal because it uses sort by without specifying the order, which defaults to ascending, but explicitly mentioning asc improves clarity.\u003Cbr\u003ECorrect code should look like:\u003Cbr\u003E\u003Cimg src=\u0022images/206b3225d8fb468f8b2a94c3032d7b73_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/206b3225d8fb468f8b2a94c3032d7b73_question_1.jpg"
    ],
    "AnswerImages": [
      "images/206b3225d8fb468f8b2a94c3032d7b73_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 84 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-84-discussion-p1150794.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 84,
    "QuestionText": "You are developing a data pipeline named Pipeline1.\u003Cbr\u003EYou need to add a Copy data activity that will copy data from a Snowflake data source to a Fabric warehouse. Which option from the Settings tab of the Copy data activity must you configure?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Enable logging",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Enable staging",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Degree of copy parallelism",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Fault tolerance"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 84 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-84-discussion-p1141784.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 84,
    "QuestionText": "You have a Fabric capacity that contains a workspace named Workspace1. Workspace1 contains a lakehouse named Lakehouse1, a data pipeline, a notebook, and several Microsoft Power BI reports.\u003Cbr\u003EA user named User1 wants to use SQL to analyze the data in Lakehouse1.\u003Cbr\u003EYou need to configure access for User1. The solution must meet the following requirements:\u003Cbr\u003EProvide User1 with read access to the table data in Lakehouse1.\u003Cbr\u003EPrevent User1 from using Apache Spark to query the underlying files in Lakehouse1.\u003Cbr\u003EPrevent User1 from accessing other items in Workspace1.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Share Lakehouse1 with User1 directly and select Read all SQL endpoint data.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Assign User1 the Viewer role for Workspace1. Share Lakehouse1 with User1 and select Read all SQL endpoint data.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Share Lakehouse1 with User1 directly and select Build reports on the default semantic model.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Assign User1 the Member role for Workspace1. Share Lakehouse1 with User1 and select Read all SQL endpoint data."
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "To meet the specified requirements for User1, the solution must ensure:\u003Cbr\u003ERead access to the table data in Lakehouse1: User1 needs permission to access the data within Lakehouse1. By sharing Lakehouse1 with User1 and selecting the Read all SQL endpoint data option, User1 will be able to query the data via SQL endpoints.\u003Cbr\u003EPrevent Apache Spark usage: By sharing the lakehouse directly and selecting the SQL endpoint data option, you specifically enable SQL-based access to the data, preventing User1 from using Apache Spark to query the data.\u003Cbr\u003EPrevent access to other items in Workspace1: Assigning User1 the Viewer role for Workspace1 ensures that User1 can only view the shared items (in this case, Lakehouse1), without accessing other resources such as notebooks, pipelines, or Power BI reports within Workspace1.\u003Cbr\u003EThis approach provides the appropriate level of access while restricting User1 to only the required resources and preventing access to other workspace assets.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 86 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-86-discussion-p1303543.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 86,
    "QuestionText": "You have an Azure SQL database named DBl\u003Cbr\u003EIn a Fabric workspace, you deploy an eventstream named EventSlreamDBI to stream record changes from DB1 into a lakehouse.\u003Cbr\u003EYou discover that events are NOT being propagated to EventStreamDBL You need to ensure that the events are propagated to EventStreamDBl. What should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Enable change data capture (CDC) for DB1.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Enable Extended Events for DBl",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Create a read-only replica of DB1.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Create an Azure Stream Analytics job."
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 86 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-86-discussion-p1218442.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 86,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou have a Fabric workspace.\u003Cbr\u003EYou are debugging a statement and discover the following issues:\u003Cbr\u003ESometimes, the statement fails to return all the expected rows.\u003Cbr\u003EThe PurchaseDate output column is NOT in the expected format of mmm dd, yy.\u003Cbr\u003EYou need to resolve the issues. The solution must ensure that the data types of the results are retained. The results can contain blank cells.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/6bc2666f99084573888b43807f01c92e_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/6bc2666f99084573888b43807f01c92e_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/6bc2666f99084573888b43807f01c92e_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/6bc2666f99084573888b43807f01c92e_question_1.jpg"
    ],
    "AnswerImages": [
      "images/6bc2666f99084573888b43807f01c92e_answer_1.jpg",
      "images/6bc2666f99084573888b43807f01c92e_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 87 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-87-discussion-p1168811.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 87,
    "QuestionText": "You are building a data loading pattern by using a Fabric data pipeline. The source is an Azure SQL database that contains 25 tables. The destination is a lakehouse.\u003Cbr\u003EIn a warehouse, you create a control table named Control.Object as shown in the exhibit. (Click the Exhibit tab.) You need to build a data pipeline that will support the dynamic ingestion of the tables listed in the control table by using a single execution.\u003Cbr\u003EWhich three actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.\u003Cbr\u003E\u003Cimg src=\u0022images/b3dbc321d41643ab9b09c1fcce051e6f_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/b3dbc321d41643ab9b09c1fcce051e6f_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/b3dbc321d41643ab9b09c1fcce051e6f_question_1.jpg"
    ],
    "AnswerImages": [
      "images/b3dbc321d41643ab9b09c1fcce051e6f_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 88 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-88-discussion-p1176508.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 88,
    "QuestionText": "You have two Fabric notebooks named Load_Salesperson and Load_Orders that read data from Parquet files in a lakehouse. Load_Salesperson writes to a Delta table named dim_salesperson. Load.Orders writes to a Delta table named fact_orders and is dependent on the successful execution of Load_Salesperson.\u003Cbr\u003EYou need to implement a pattern to dynamically execute Load_Salesperson and Load_Orders in the appropriate order by using a notebook.\u003Cbr\u003EHow should you complete the code? To answer, drag the appropriate values the correct targets. Each value may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/21e04f3704904f5cac4e9d0f12b724aa_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/21e04f3704904f5cac4e9d0f12b724aa_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/21e04f3704904f5cac4e9d0f12b724aa_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/21e04f3704904f5cac4e9d0f12b724aa_question_1.jpg"
    ],
    "AnswerImages": [
      "images/21e04f3704904f5cac4e9d0f12b724aa_answer_1.jpg",
      "images/21e04f3704904f5cac4e9d0f12b724aa_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 89 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-89-discussion-p1209977.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 89,
    "QuestionText": "You have a Fabric workspace that contains an eventhouse and a KQL database named Database1. Database1 has the following:\u003Cbr\u003EA table named Table1\u003Cbr\u003EA table named Table2\u003Cbr\u003EAn update policy named Policy1\u003Cbr\u003EPolicy1 sends data from Table1 to Table2.\u003Cbr\u003EThe following is a sample of the data in Table2.\u003Cbr\u003E\u003Cimg src=\u0022images/0b8be1819ba5477aa200b0bd1c59823e_question_1.jpg\u0022\u003E\u003Cbr\u003ERecently, the following actions were performed on Table1:\u003Cbr\u003EAn additional element named temperature was added to the StreamData column.\u003Cbr\u003EThe data type of the Timestamp column was changed to date.\u003Cbr\u003EThe data type of the DeviceId column was changed to string.\u003Cbr\u003EYou plan to load additional records to Table2.\u003Cbr\u003EWhich two records will load from Table1 to Table2? Each correct answer presents a complete solution.\u003Cbr\u003ENOTE: Each correct selection is worth one point.",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E \u003Cimg src=\u0022images/0b8be1819ba5477aa200b0bd1c59823e_option_1.jpg\u0022\u003E",
      "\u003Cstrong\u003EB.\u003C/strong\u003E \u003Cimg src=\u0022images/0b8be1819ba5477aa200b0bd1c59823e_option_2.jpg\u0022\u003E\u003Cbr\u003EC\u003Cbr\u003E\u003Cimg src=\u0022images/0b8be1819ba5477aa200b0bd1c59823e_option_3.jpg\u0022\u003E",
      "\u003Cstrong\u003EC.\u003C/strong\u003E \u003Cimg src=\u0022images/0b8be1819ba5477aa200b0bd1c59823e_option_4.jpg\u0022\u003E"
    ],
    "SuggestedAnswer": "B,C",
    "ExplanationHtml": "Changes to Table1 Structure:\u003Cbr\u003EStreamData column: An additional temperature element was added.\u003Cbr\u003ETimestamp column: Data type changed from datetime to date.\u003Cbr\u003EDeviceId column: Data type changed from guid to string.\u003Cbr\u003EImpact of Changes:\u003Cbr\u003EOnly records that comply with Table2\u0027s structure will load.\u003Cbr\u003ERecords that deviate from Table2\u0027s column data types or structure will be rejected.\u003Cbr\u003ERecord B:\u003Cbr\u003ETimestamp: Matches Table2 (datetime format).\u003Cbr\u003EDeviceId: Matches Table2 (guid format).\u003Cbr\u003EStreamData: Contains only the index and eventid, which matches Table2.\u003Cbr\u003EAccepted because it fully matches Table2\u0027s structure and data types.\u003Cbr\u003ERecord D:\u003Cbr\u003ETimestamp: Matches Table2 (datetime format).\u003Cbr\u003EDeviceId: Matches Table2 (guid format).\u003Cbr\u003EStreamData: Matches Table2\u0027s structure.\u003Cbr\u003EAccepted because it fully matches Table2\u0027s structure and data types.",
    "QuestionImages": [
      "images/0b8be1819ba5477aa200b0bd1c59823e_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": [
      "images/0b8be1819ba5477aa200b0bd1c59823e_option_1.jpg",
      "images/0b8be1819ba5477aa200b0bd1c59823e_option_2.jpg",
      "images/0b8be1819ba5477aa200b0bd1c59823e_option_3.jpg",
      "images/0b8be1819ba5477aa200b0bd1c59823e_option_4.jpg"
    ]
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 90 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-90-discussion-p1201386.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 90,
    "QuestionText": "You need to create the product dimension.\u003Cbr\u003EHow should you complete the Apache Spark SQL code? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/2dc58b108f6343499913c7f172d4d64a_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/2dc58b108f6343499913c7f172d4d64a_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003EA screenshot of a computer Description automatically generated\u003Cbr\u003E\u003Cimg src=\u0022images/2dc58b108f6343499913c7f172d4d64a_answer_2.jpg\u0022\u003E\u003Cbr\u003EJoin between Products and ProductSubCategories:\u003Cbr\u003EUse an INNER JOIN.\u003Cbr\u003EThe goal is to include only products that are assigned to a subcategory. An INNER JOIN ensures that only matching records (i.e., products with a valid subcategory) are included.\u003Cbr\u003EJoin between ProductSubCategories and ProductCategories:\u003Cbr\u003EUse an INNER JOIN.\u003Cbr\u003ESimilar to the above logic, we want to include only subcategories assigned to a valid product category. An INNER JOIN ensures this condition is met.\u003Cbr\u003EWHERE Clause\u003Cbr\u003ECondition: IsActive = 1\u003Cbr\u003EOnly active products (where IsActive equals 1) should be included in the gold layer. This filters out inactive products.",
    "QuestionImages": [
      "images/2dc58b108f6343499913c7f172d4d64a_question_1.jpg"
    ],
    "AnswerImages": [
      "images/2dc58b108f6343499913c7f172d4d64a_answer_1.jpg",
      "images/2dc58b108f6343499913c7f172d4d64a_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 90 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-90-discussion-p1135724.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 90,
    "QuestionText": "You have a Fabric workspace named Workspace1 that contains the items shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/e0796cf9bcf9476894bf50b3d7ffff63_question_1.jpg\u0022\u003E\u003Cbr\u003EFor Model1, the Keep your Direct Lake data up to date option is disabled.\u003Cbr\u003EYou need to configure the execution of the items to meet the following requirements:\u003Cbr\u003ENotebook1 must execute every weekday at 8:00 AM.\u003Cbr\u003ENotebook2 must execute when a file is saved to an Azure Blob Storage container.\u003Cbr\u003EModel1 must refresh when Notebook1 has executed successfully.\u003Cbr\u003EHow should you orchestrate each item? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/e0796cf9bcf9476894bf50b3d7ffff63_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/e0796cf9bcf9476894bf50b3d7ffff63_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/e0796cf9bcf9476894bf50b3d7ffff63_question_1.jpg",
      "images/e0796cf9bcf9476894bf50b3d7ffff63_question_2.jpg"
    ],
    "AnswerImages": [
      "images/e0796cf9bcf9476894bf50b3d7ffff63_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 91 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-91-discussion-p1216688.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 91,
    "QuestionText": "You have the development groups shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/877f548a5212425da0b3bde32359c030_question_1.jpg\u0022\u003E\u003Cbr\u003EYou have the projects shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/877f548a5212425da0b3bde32359c030_question_2.jpg\u0022\u003E\u003Cbr\u003EYou need to recommend which Fabric item to use based on each development group\u0027s skillset The solution must meet the project requirements and minimize development effort What should you recommend for each group? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/877f548a5212425da0b3bde32359c030_question_3.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/877f548a5212425da0b3bde32359c030_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/877f548a5212425da0b3bde32359c030_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/877f548a5212425da0b3bde32359c030_question_1.jpg",
      "images/877f548a5212425da0b3bde32359c030_question_2.jpg",
      "images/877f548a5212425da0b3bde32359c030_question_3.jpg"
    ],
    "AnswerImages": [
      "images/877f548a5212425da0b3bde32359c030_answer_1.jpg",
      "images/877f548a5212425da0b3bde32359c030_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 91 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-91-discussion-p1153377.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 91,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a Fabric eventstream that loads data into a table named Bike_Location in a KQL database. The table contains the following columns:\u003Cbr\u003EBikepointID\u003Cbr\u003EStreet\u003Cbr\u003ENeighbourhood\u003Cbr\u003ENo_Bikes\u003Cbr\u003ENo_Empty_Docks\u003Cbr\u003ETimestamp\u003Cbr\u003EYou need to apply transformation and filter logic to prepare the data for consumption. The solution must return data for a neighbourhood named Sands End when No_Bikes is at least 15. The results must be ordered by No_Bikes in ascending order.\u003Cbr\u003ESolution: You use the following code segment:\u003Cbr\u003E\u003Cimg src=\u0022images/876fcbab9257465090452bb379586a44_question_1.jpg\u0022\u003E\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E no"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "This code does not meet the goal because this is an SQL-like query and cannot be executed in KQL, which is required for the database.\u003Cbr\u003ECorrect code should look like:\u003Cbr\u003E\u003Cimg src=\u0022images/876fcbab9257465090452bb379586a44_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/876fcbab9257465090452bb379586a44_question_1.jpg"
    ],
    "AnswerImages": [
      "images/876fcbab9257465090452bb379586a44_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 92 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-92-discussion-p1213931.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 92,
    "QuestionText": "You need to ensure that WorkspaceA can be configured for source control. Which two actions should you perform?\u003Cbr\u003EEach correct answer presents part of the solution. NOTE: Each correct selection is worth one point.",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Assign WorkspaceA to Capl.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E From Tenant setting, set Users can synchronize workspace items with their Git repositories to Enabled",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Configure WorkspaceA to use a Premium Per User (PPU) license",
      "\u003Cstrong\u003ED.\u003C/strong\u003E From Tenant setting, set Users can sync workspace items with GitHub repositories to Enabled"
    ],
    "SuggestedAnswer": "A,B",
    "ExplanationHtml": "Topic 2, Litware, IncCase Study\u003Cbr\u003EThis is a case study. Case studies are not timed separately. You can use as much exam time as you would like to complete each case. However, there may be additional case studies and sections on this exam. You must manage your time to ensure that you are able to complete all questions included on this exam in the time provided.\u003Cbr\u003ETo answer the questions included in a case study, you will need to reference information that is provided in the case study. Case studies might contain exhibits and other resources that provide more information about the scenario that is described in the case study. Each question is independent of the other questions in this case study.\u003Cbr\u003EAt the end of this case study, a review screen will appear. This screen allows you to review your answers and to make changes before you move to the next section of the exam. After you begin a new section, you cannot return to this section.\u003Cbr\u003ETo start the case study\u003Cbr\u003ETo display the first question in this case study, click the Next button. Use the buttons in the left pane to explore the content of the case study before you answer the questions. Clicking these buttons displays information such as business requirements, existing environment, and problem statements. If the case study has an All Information tab, note that the information displayed is identical to the information displayed on the subsequent tabs. When you are ready to answer a question, click the Question button to return to the question.\u003Cbr\u003EOverview\u003Cbr\u003ELitware, Inc. is a publishing company that has an online bookstore and several retail bookstores worldwide.\u003Cbr\u003ELitware also manages an online advertising business for the authors it represents.\u003Cbr\u003EExisting Environment. Fabric Environment\u003Cbr\u003ELitware has a Fabric workspace named Workspace1. High concurrency is enabled for Workspace1.\u003Cbr\u003EThe company has a data engineering team that uses Python for data processing.\u003Cbr\u003EExisting Environment. Data Processing\u003Cbr\u003EThe retail bookstores send sales data at the end of each business day, while the online bookstore constantly provides logs and sales data to a central enterprise resource planning (ERP) system.\u003Cbr\u003ELitware implements a medallion architecture by using the following three layers: bronze, silver, and gold. The sales data is ingested from the ERP system as Parquet files that land in the Files folder in a lakehouse.\u003Cbr\u003ENotebooks are used to transform the files in a Delta table for the bronze and silver layers. The gold layer is in a warehouse that has V-Order disabled.\u003Cbr\u003ELitware has image files of book covers in Azure Blob Storage. The files are loaded into the Files folder.\u003Cbr\u003EExisting Environment. Sales Data\u003Cbr\u003EMonth-end sales data is processed on the first calendar day of each month. Data that is older than one month never changes.\u003Cbr\u003EIn the source system, the sales data refreshes every six hours starting at midnight each day.\u003Cbr\u003EThe sales data is captured in a Dataflow Gen1 dataflow. When the dataflow runs, new and historical data is captured. The dataflow captures the following fields of the source:\u003Cbr\u003ESales Date\u003Cbr\u003EAuthor\u003Cbr\u003EPrice\u003Cbr\u003EUnits\u003Cbr\u003ESKU\u003Cbr\u003EA table named AuthorSales stores the sales data that relates to each author. The table contains a column named AuthorEmail. Authors authenticate to a guest Fabric tenant by using their email address.\u003Cbr\u003EExisting Environment. Security Groups\u003Cbr\u003ELitware has the following security groups:\u003Cbr\u003ESales\u003Cbr\u003EFabric Admins\u003Cbr\u003EStreaming Admins\u003Cbr\u003EExisting Environment. Performance Issues\u003Cbr\u003EBusiness users perform ad-hoc queries against the warehouse. The business users indicate that reports against the warehouse sometimes run for two hours and fail to load as expected. Upon further investigation, the data engineering team receives the following error message when the reports fail to load: \u0022The SQL query failed while running.\u0022 The data engineering team wants to debug the issue and find queries that cause more than one failure.\u003Cbr\u003EWhen the authors have new book releases, there is often an increase in sales activity. This increase slows the data ingestion process.\u003Cbr\u003EThe company\u0027s sales team reports that during the last month, the sales data has NOT been up-to-date when they arrive at work in the morning.\u003Cbr\u003ERequirements. Planned Changes\u003Cbr\u003ELitware recently signed a contract to receive book reviews. The provider of the reviews exposes the data in Amazon Simple Storage Service (Amazon S3) buckets.\u003Cbr\u003ELitware plans to manage Search Engine Optimization (SEO) for the authors. The SEO data will be streamed from a REST API.\u003Cbr\u003ERequirements. Version Control\u003Cbr\u003ELitware plans to implement a version control solution in Fabric that will use GitHub integration and follow the principle of least privilege.\u003Cbr\u003ERequirements. Governance Requirements\u003Cbr\u003ETo control data platform costs, the data platform must use only Fabric services and items. Additional Azure resources must NOT be provisioned.\u003Cbr\u003ERequirements. Data Requirements\u003Cbr\u003ELitware identifies the following data requirements:\u003Cbr\u003EProcess the SEO data in near-real-time (NRT).\u003Cbr\u003EMake the book reviews available in the lakehouse without making a copy of the data.\u003Cbr\u003EWhen a new book cover image arrives in the Files folder, process the image as soon as possible.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 92 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-92-discussion-p1140423.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 92,
    "QuestionText": "You are building a Fabric notebook named MasterNotebookl in a workspace. MasterNotebookl contains the following code.\u003Cbr\u003E\u003Cimg src=\u0022images/5c790d4c3370456d84ef84c16d191bd6_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to ensure that the notebooks are executed in the following sequence:\u003Cbr\u003E1. Notebook_03\u003Cbr\u003E2. Notebook.Ol\u003Cbr\u003E3. Notebook_02\u003Cbr\u003EWhich two actions should you perform? Each correct answer presents part of the solution. NOTE: Each correct selection is worth one point.",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Add dependencies to the execution of Notebook_03.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Change the concurrency to 3.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Move the declaration of Notebook_03 to the top of the Directed Acyclic Graph (DAG) definition.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Move the declaration of Notebook_02 to the bottom of the Directed Acyclic Graph (DAG) definition.",
      "\u003Cstrong\u003EE.\u003C/strong\u003E Split the Directed Acyclic Graph (DAG) definition into three separate definitions.",
      "\u003Cstrong\u003EF.\u003C/strong\u003E Add dependencies to the execution of Note boo k_02."
    ],
    "SuggestedAnswer": "C,F",
    "ExplanationHtml": "",
    "QuestionImages": [
      "images/5c790d4c3370456d84ef84c16d191bd6_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 94 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-94-discussion-p1217244.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 94,
    "QuestionText": "You have an Azure subscription that contains a blob storage account named sa1. Sa1 contains two files named Filelxsv and File2.csv.\u003Cbr\u003EYou have a Fabric tenant that contains the items shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/567cc0b0541540ebac963c221bd1dc64_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to configure Pipeline1 to perform the following actions:\u003Cbr\u003E* At 2 PM each day, process Filel.csv and load the file into flhl.\u003Cbr\u003E* At 5 PM each day. process File2.csv and load the file into flhl.\u003Cbr\u003EThe solution must minimize development effort. What should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E an activator",
      "\u003Cstrong\u003EB.\u003C/strong\u003E a data pipeline trigger",
      "\u003Cstrong\u003EC.\u003C/strong\u003E a job definition",
      "\u003Cstrong\u003ED.\u003C/strong\u003E a data pipeline schedule"
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "",
    "QuestionImages": [
      "images/567cc0b0541540ebac963c221bd1dc64_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 94 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-94-discussion-p1202817.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 94,
    "QuestionText": "Your company has a team of developers. The team creates Python libraries of reusable code that is used to transform data.\u003Cbr\u003EYou create a Fabric workspace name Workspace1 that will be used to develop extract, transform, and load (ETL) solutions by using notebooks.\u003Cbr\u003EYou need to ensure that the libraries are available by default to new notebooks in Workspace1.\u003Cbr\u003EWhich three actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.\u003Cbr\u003E\u003Cimg src=\u0022images/c6da7b317e724be2873ea1294f6e7fbb_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/c6da7b317e724be2873ea1294f6e7fbb_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/c6da7b317e724be2873ea1294f6e7fbb_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/c6da7b317e724be2873ea1294f6e7fbb_question_1.jpg"
    ],
    "AnswerImages": [
      "images/c6da7b317e724be2873ea1294f6e7fbb_answer_1.jpg",
      "images/c6da7b317e724be2873ea1294f6e7fbb_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 94 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-94-discussion-p1191870.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 94,
    "QuestionText": "You have three users named User1, User2, and User3.\u003Cbr\u003EYou have the Fabric workspaces shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/c368381f56b64218bac1cb626f71a1c4_question_1.jpg\u0022\u003E\u003Cbr\u003EYou have a security group named Group1 that contains User1 and User3.\u003Cbr\u003EThe Fabric admin creates the domains shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/c368381f56b64218bac1cb626f71a1c4_question_2.jpg\u0022\u003E\u003Cbr\u003EUser1 creates a new workspace named Workspace3.\u003Cbr\u003EYou add Group1 to the default domain of Domain1.\u003Cbr\u003EFor each of the following statements, select Yes if the statement is true. Otherwise, select No.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/c368381f56b64218bac1cb626f71a1c4_question_3.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/c368381f56b64218bac1cb626f71a1c4_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/c368381f56b64218bac1cb626f71a1c4_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/c368381f56b64218bac1cb626f71a1c4_question_1.jpg",
      "images/c368381f56b64218bac1cb626f71a1c4_question_2.jpg",
      "images/c368381f56b64218bac1cb626f71a1c4_question_3.jpg"
    ],
    "AnswerImages": [
      "images/c368381f56b64218bac1cb626f71a1c4_answer_1.jpg",
      "images/c368381f56b64218bac1cb626f71a1c4_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 94 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-94-discussion-p1190987.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 94,
    "QuestionText": "You are building a data orchestration pattern by using a Fabric data pipeline named Dynamic Data Copy as shown in the exhibit. (Click the Exhibit tab.)\u003Cbr\u003E\u003Cimg src=\u0022images/433f12f3bd0142a2b2e097777e586070_question_1.jpg\u0022\u003E\u003Cbr\u003EDynamic Data Copy does NOT use parametrization.\u003Cbr\u003EYou need to configure the ForEach activity to receive the list of tables to be copied.\u003Cbr\u003EHow should you complete the pipeline expression? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/433f12f3bd0142a2b2e097777e586070_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/433f12f3bd0142a2b2e097777e586070_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/433f12f3bd0142a2b2e097777e586070_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/433f12f3bd0142a2b2e097777e586070_question_1.jpg",
      "images/433f12f3bd0142a2b2e097777e586070_question_2.jpg"
    ],
    "AnswerImages": [
      "images/433f12f3bd0142a2b2e097777e586070_answer_1.jpg",
      "images/433f12f3bd0142a2b2e097777e586070_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 95 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-95-discussion-p1136850.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 95,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a KQL database that contains two tables named Stream and Reference. Stream contains streaming data in the following format.\u003Cbr\u003E\u003Cimg src=\u0022images/1eb25f41086c4814a048eb8ac15e53e6_question_1.jpg\u0022\u003E\u003Cbr\u003EReference contains reference data in the following format.\u003Cbr\u003E\u003Cimg src=\u0022images/1eb25f41086c4814a048eb8ac15e53e6_question_2.jpg\u0022\u003E\u003Cbr\u003EBoth tables contain millions of rows.\u003Cbr\u003EYou have the following KQL queryset.\u003Cbr\u003E\u003Cimg src=\u0022images/1eb25f41086c4814a048eb8ac15e53e6_question_3.jpg\u0022\u003E\u003Cbr\u003EYou need to reduce how long it takes to run the KQL queryset.\u003Cbr\u003ESolution: You move the filter to line 02.\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E No"
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "Moving the filter to line 02: Filtering the Stream table before performing the join operation reduces the number of rows that need to be processed during the join. This is an effective optimization technique for queries involving large datasets.",
    "QuestionImages": [
      "images/1eb25f41086c4814a048eb8ac15e53e6_question_1.jpg",
      "images/1eb25f41086c4814a048eb8ac15e53e6_question_2.jpg",
      "images/1eb25f41086c4814a048eb8ac15e53e6_question_3.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 96 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-96-discussion-p1189566.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 96,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a Fabric eventstream that loads data into a table named Bike_Location in a KQL database. The table contains the following columns:\u003Cbr\u003EBikepointID\u003Cbr\u003EStreet\u003Cbr\u003ENeighbourhood\u003Cbr\u003ENo_Bikes\u003Cbr\u003ENo_Empty_Docks\u003Cbr\u003ETimestamp\u003Cbr\u003EYou need to apply transformation and filter logic to prepare the data for consumption. The solution must return data for a neighbourhood named Sands End when No_Bikes is at least 15. The results must be ordered by No_Bikes in ascending order.\u003Cbr\u003ESolution: You use the following code segment:\u003Cbr\u003E\u003Cimg src=\u0022images/377e5d59bbe2452fbb9aee363b10461a_question_1.jpg\u0022\u003E\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E no"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "This code does not meet the goal because it uses order by, which is not valid in KQL. The correct term in KQL is sort by.\u003Cbr\u003ECorrect code should look like:\u003Cbr\u003E\u003Cimg src=\u0022images/377e5d59bbe2452fbb9aee363b10461a_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/377e5d59bbe2452fbb9aee363b10461a_question_1.jpg"
    ],
    "AnswerImages": [
      "images/377e5d59bbe2452fbb9aee363b10461a_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 98 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-98-discussion-p1176807.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 98,
    "QuestionText": "You need to recommend a method to populate the POS1 data to the lakehouse medallion layers.\u003Cbr\u003EWhat should you recommend for each layer? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/796b2fe543734b49a22d57e687da9119_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/796b2fe543734b49a22d57e687da9119_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003EA screenshot of a computer Description automatically generated\u003Cbr\u003E\u003Cimg src=\u0022images/796b2fe543734b49a22d57e687da9119_answer_2.jpg\u0022\u003E\u003Cbr\u003EBronze Layer: A pipeline Copy activity\u003Cbr\u003EThe bronze layer is used to store raw, unprocessed data. The requirements specify that no transformations should be applied before landing the data in this layer. Using a pipeline Copy activity ensures minimal development effort, built-in connectors, and the ability to ingest the data directly into the Delta format in the bronze layer.\u003Cbr\u003ESilver Layer: A notebook\u003Cbr\u003EThe silver layer involves extensive data cleansing (deduplication, handling missing values, and standardizing capitalization). A notebook provides the flexibility to implement complex transformations and is well-suited for this task.",
    "QuestionImages": [
      "images/796b2fe543734b49a22d57e687da9119_question_1.jpg"
    ],
    "AnswerImages": [
      "images/796b2fe543734b49a22d57e687da9119_answer_1.jpg",
      "images/796b2fe543734b49a22d57e687da9119_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 100 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-100-discussion-p1317927.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 100,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a Fabric eventstream that loads data into a table named Bike_Location in a KQL database. The table contains the following columns:\u003Cbr\u003EBikepointID\u003Cbr\u003EStreet\u003Cbr\u003ENeighbourhood\u003Cbr\u003ENo_Bikes\u003Cbr\u003ENo_Empty_Docks\u003Cbr\u003ETimestamp\u003Cbr\u003EYou need to apply transformation and filter logic to prepare the data for consumption. The solution must return data for a neighbourhood named Sands End when No_Bikes is at least 15. The results must be ordered by No_Bikes in ascending order.\u003Cbr\u003ESolution: You use the following code segment:\u003Cbr\u003E\u003Cimg src=\u0022images/c40b66cd457e476eb06886e8845a3ac2_question_1.jpg\u0022\u003E\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E no"
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "Filter Condition: It correctly filters rows where Neighbourhood is \u0022 Sands End \u0022 and No_Bikes is greater than or equal to 15.\u003Cbr\u003ESorting: The sorting is explicitly done by No_Bikes in ascending order using sort by No_Bikes asc.\u003Cbr\u003EProjection: It projects the required columns (BikepointID, Street, Neighbourhood, No_Bikes, No_Empty_Docks, Timestamp), which minimizes the data returned for consumption.",
    "QuestionImages": [
      "images/c40b66cd457e476eb06886e8845a3ac2_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 100 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-100-discussion-p1158594.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 100,
    "QuestionText": "You need to develop an orchestration solution in fabric that will load each item one after the other. The solution must be scheduled to run every 15 minutes. Which type of item should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E warehouse",
      "\u003Cstrong\u003EB.\u003C/strong\u003E data pipeline",
      "\u003Cstrong\u003EC.\u003C/strong\u003E notebook",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Dataflow Gen2 dataflow"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 103 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-103-discussion-p1285618.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 103,
    "QuestionText": "You have a Fabric warehouse named DW1 that loads data by using a data pipeline named Pipeline1. Pipeline1 uses a Copy data activity with a dynamic SQL source. Pipeline1 is scheduled to run every 15 minutes.\u003Cbr\u003EYou discover that Pipeline1 keeps failing.\u003Cbr\u003EYou need to identify which SQL query was executed when the pipeline failed.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E From Monitoring hub, select the latest failed run of Pipeline1, and then view the output JSON.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E From Monitoring hub, select the latest failed run of Pipeline1, and then view the input JSON.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E From Real-time hub, select Fabric events, and then review the details of Microsoft.Fabric.\u003Cbr\u003EItemReadFailed.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E From Real-time hub, select Fabric events, and then review the details of Microsoft. Fabric.ItemUpdateFailed."
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "The input JSON contains the configuration details and parameters passed to the Copy data activity during execution, including the dynamically generated SQL query.\u003Cbr\u003EViewing the input JSON for the failed pipeline run provides direct insight into what query was executed at the time of failure.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 103 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-103-discussion-p1212754.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 103,
    "QuestionText": "You have a Fabric workspace that contains an eventstream named Eventstream1. Eventstream1 processes data from a thermal sensor by using event stream processing, and then stores the data in a lakehouse.\u003Cbr\u003EYou need to modify Eventstream1 to include the standard deviation of the temperature.\u003Cbr\u003EWhich transform operator should you include in the Eventstream1 logic?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Expand",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Group by",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Union",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Aggregate"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "To compute the standard deviation of the temperature from the thermal sensor data, you would use the Aggregate transform operator in Eventstream1. The Aggregate operator allows you to apply functions like sum, average, count, and statistical functions like standard deviation across a group of rows or events. This operator is ideal for operations that require summarizing or computing statistics over a dataset, such as calculating the standard deviation.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 105 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-105-discussion-p1283913.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 105,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou are processing streaming data from an external data provider.\u003Cbr\u003EYou have the following code segment.\u003Cbr\u003E\u003Cimg src=\u0022images/660b021015b94fce8cacac5b89fee665_question_1.jpg\u0022\u003E\u003Cbr\u003EFor each of the following statements, select Yes if the statement is true. Otherwise, select No.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/660b021015b94fce8cacac5b89fee665_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/660b021015b94fce8cacac5b89fee665_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/660b021015b94fce8cacac5b89fee665_answer_2.jpg\u0022\u003E\u003Cbr\u003ELitware from New York will be displayed at the top of the result set - Yes The data is sorted first by Location in descending order and then by UnitsSold in descending order. Since \u0022 New York \u0022 is alphabetically the last Location, it will appear first in the result set. Within \u0022 New York \u0022 , Litware has the highest UnitsSold (1000), so it will be displayed at the top.\u003Cbr\u003EFabrikam in Seattle will have value = 2 in the Rank column - No\u003Cbr\u003EThe row_rank_dense function assigns dense ranks based on UnitsSold within each location. In \u0022 Seattle \u0022 :\u003Cbr\u003EContoso has UnitsSold = 300 # Rank 1\u003Cbr\u003ELitware has UnitsSold = 100 # Rank 2\u003Cbr\u003EFabrikam also has UnitsSold = 100, so it shares the same rank (2) as Litware.\u003Cbr\u003ELitware in San Francisco will have the same value in the Rank column as Litware in New York - No The rank is calculated separately for each location. In \u0022 San Francisco \u0022 :\u003Cbr\u003EBoth Relecloud and Litware have UnitsSold = 500, so they share the same rank (1).\u003Cbr\u003EIn \u0022 New York \u0022 , Litware has the highest UnitsSold = 1000 # Rank 1.\u003Cbr\u003ESince ranks are calculated independently for each location, Litware in San Francisco does not share the same rank as Litware in New York.",
    "QuestionImages": [
      "images/660b021015b94fce8cacac5b89fee665_question_1.jpg",
      "images/660b021015b94fce8cacac5b89fee665_question_2.jpg"
    ],
    "AnswerImages": [
      "images/660b021015b94fce8cacac5b89fee665_answer_1.jpg",
      "images/660b021015b94fce8cacac5b89fee665_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 106 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-106-discussion-p1197417.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 106,
    "QuestionText": "You have a Fabric workspace named Workspace1 that contains the items shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/0c3058e1dc8a43e5860a766dcab8d3c3_question_1.jpg\u0022\u003E\u003Cbr\u003EFor Model1, the Keep your Direct Lake data up to date option is disabled.\u003Cbr\u003EYou need to configure the execution of the items to meet the following requirements:\u003Cbr\u003ENotebook1 must execute every weekday at 8:00 AM.\u003Cbr\u003ENotebook2 must execute when a file is saved to an Azure Blob Storage container.\u003Cbr\u003EModel1 must refresh when Notebook1 has executed successfully.\u003Cbr\u003EHow should you orchestrate each item? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/0c3058e1dc8a43e5860a766dcab8d3c3_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/0c3058e1dc8a43e5860a766dcab8d3c3_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/0c3058e1dc8a43e5860a766dcab8d3c3_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/0c3058e1dc8a43e5860a766dcab8d3c3_question_1.jpg",
      "images/0c3058e1dc8a43e5860a766dcab8d3c3_question_2.jpg"
    ],
    "AnswerImages": [
      "images/0c3058e1dc8a43e5860a766dcab8d3c3_answer_1.jpg",
      "images/0c3058e1dc8a43e5860a766dcab8d3c3_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 111 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-111-discussion-p1217925.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 111,
    "QuestionText": "You have a Fabric workspace that contains a large table named Table1. Table1 contains 2 billion rows.\u003Cbr\u003EYou have a data source that generates a data file every 30 minutes The file contains only changes that occurred since the last file was generated.\u003Cbr\u003EYou plan to deploy a data pipeline that will process each data file when it is generated and load the contents into Table1. You need to recommend which loading pattern to use for the following operations:\u003Cbr\u003E* Create new records.\u003Cbr\u003E* Delete existing records.\u003Cbr\u003EThe solution must support the versioning of existing records.\u003Cbr\u003EWhat should you recommend for each operation? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/15d6aa1e88dc48549ef81638c7bcff8c_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/15d6aa1e88dc48549ef81638c7bcff8c_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/15d6aa1e88dc48549ef81638c7bcff8c_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/15d6aa1e88dc48549ef81638c7bcff8c_question_1.jpg"
    ],
    "AnswerImages": [
      "images/15d6aa1e88dc48549ef81638c7bcff8c_answer_1.jpg",
      "images/15d6aa1e88dc48549ef81638c7bcff8c_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 119 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-119-discussion-p1326386.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 119,
    "QuestionText": "You need to recommend a Fabric streaming solution that will use the sources shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/770e910d0af94edaba7e292e5b368bc7_question_1.jpg\u0022\u003E\u003Cbr\u003EThe solution must minimize development effort.\u003Cbr\u003EWhat should you include in the recommendation for each source? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/770e910d0af94edaba7e292e5b368bc7_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/770e910d0af94edaba7e292e5b368bc7_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/770e910d0af94edaba7e292e5b368bc7_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/770e910d0af94edaba7e292e5b368bc7_question_1.jpg",
      "images/770e910d0af94edaba7e292e5b368bc7_question_2.jpg"
    ],
    "AnswerImages": [
      "images/770e910d0af94edaba7e292e5b368bc7_answer_1.jpg",
      "images/770e910d0af94edaba7e292e5b368bc7_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 124 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-124-discussion-p1300548.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 124,
    "QuestionText": "You have a Fabric workspace named Workspace! that contains an Azure Data Factory pipeline named Pipeline1 You need to monitor the execution and activity status of Pipeline1 and automatically email an alert if the pipeline fails. The solution must minimize development and administrative effort.\u003Cbr\u003EWhat should you use to monitor Pipeline1, and what should you use to email the alert? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/3b69126b65054a788bbe30efcf6ad24c_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/3b69126b65054a788bbe30efcf6ad24c_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/3b69126b65054a788bbe30efcf6ad24c_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/3b69126b65054a788bbe30efcf6ad24c_question_1.jpg"
    ],
    "AnswerImages": [
      "images/3b69126b65054a788bbe30efcf6ad24c_answer_1.jpg",
      "images/3b69126b65054a788bbe30efcf6ad24c_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 1 Question 129 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-1-question-129-discussion-p1325424.html",
    "ExamCode": "DP-700",
    "Topic": 1,
    "QuestionNumber": 129,
    "QuestionText": "You have a Fabric .\u003Cbr\u003EIn Warehouse1, you create a table named DimCustomer by running the following statement.\u003Cbr\u003E\u003Cimg src=\u0022images/370e5de8d10848d1904c561c7e5e413d_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to set the Customerkey column as a primary key of the DimCustomer table.\u003Cbr\u003EWhich three code segments should you run in sequence? To answer, move the appropriate code segments from the list of code segments to the answer area and arrange them in the correct order.\u003Cbr\u003E\u003Cimg src=\u0022images/370e5de8d10848d1904c561c7e5e413d_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/370e5de8d10848d1904c561c7e5e413d_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/370e5de8d10848d1904c561c7e5e413d_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/370e5de8d10848d1904c561c7e5e413d_question_1.jpg",
      "images/370e5de8d10848d1904c561c7e5e413d_question_2.jpg"
    ],
    "AnswerImages": [
      "images/370e5de8d10848d1904c561c7e5e413d_answer_1.jpg",
      "images/370e5de8d10848d1904c561c7e5e413d_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 2 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-2-discussion-p1200310.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 2,
    "QuestionText": "You need to resolve the sales data issue. The solution must minimize the amount of data transferred.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Spilt the dataflow into two dataflows.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Configure scheduled refresh for the dataflow.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Configure incremental refresh for the dataflow. Set Store rows from the past to 1 Month.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Configure incremental refresh for the dataflow. Set Refresh rows from the past to 1 Year.",
      "\u003Cstrong\u003EE.\u003C/strong\u003E Configure incremental refresh for the dataflow. Set Refresh rows from the past to 1 Month."
    ],
    "SuggestedAnswer": "E",
    "ExplanationHtml": "The sales data issue can be resolved by configuring incremental refresh for the dataflow. Incremental refresh allows for only the new or changed data to be processed, minimizing the amount of data transferred and improving performance.\u003Cbr\u003EThe solution specifies that data older than one month never changes, so setting the refresh period to 1 Month is appropriate. This ensures that only the most recent month of data will be refreshed, reducing unnecessary data transfers.\u003Cbr\u003ETopic 2, Contoso, LtdCase Study\u003Cbr\u003EThis is a case study. Case studies are not timed separately. You can use as much exam time as you would like to complete each case. However, there may be additional case studies and sections on this exam. You must manage your time to ensure that you are able to complete all questions included on this exam in the time provided.\u003Cbr\u003ETo answer the questions included in a case study, you will need to reference information that is provided in the case study. Case studies might contain exhibits and other resources that provide more information about the scenario that is described in the case study. Each question is independent of the other questions in this case study.\u003Cbr\u003EAt the end of this case study, a review screen will appear. This screen allows you to review your answers and to make changes before you move to the next section of the exam. After you begin a new section, you cannot return to this section.\u003Cbr\u003ETo start the case study\u003Cbr\u003ETo display the first question in this case study, click the Next button. Use the buttons in the left pane to explore the content of the case study before you answer the questions. Clicking these buttons displays information such as business requirements, existing environment, and problem statements. If the case study has an All Information tab, note that the information displayed is identical to the information displayed on the subsequent tabs. When you are ready to answer a question, click the Question button to return to the question.\u003Cbr\u003EOverview. Company Overview\u003Cbr\u003EContoso, Ltd. is an online retail company that wants to modernize its analytics platform by moving to Fabric.\u003Cbr\u003EThe company plans to begin using Fabric for marketing analytics.\u003Cbr\u003EOverview. IT Structure\u003Cbr\u003EThe company\u0027s IT department has a team of data analysts and a team of data engineers that use analytics systems.\u003Cbr\u003EThe data engineers perform the ingestion, transformation, and loading of data. They prefer to use Python or SQL to transform the data.\u003Cbr\u003EThe data analysts query data and create semantic models and reports. They are qualified to write queries in Power Query and T-SQL.\u003Cbr\u003EExisting Environment. Fabric\u003Cbr\u003EContoso has an F64 capacity named Cap1. All Fabric users are allowed to create items.\u003Cbr\u003EContoso has two workspaces named WorkspaceA and WorkspaceB that currently use Pro license mode.\u003Cbr\u003EExisting Environment. Source Systems\u003Cbr\u003EContoso has a point of sale (POS) system named POS1 that uses an instance of SQL Server on Azure Virtual Machines in the same Microsoft Entra tenant as Fabric. The host virtual machine is on a private virtual network that has public access blocked. POS1 contains all the sales transactions that were processed on the company\u0027s website.\u003Cbr\u003EThe company has a software as a service (SaaS) online marketing app named MAR1. MAR1 has seven entities. The entities contain data that relates to email open rates and interaction rates, as well as website interactions. The data can be exported from MAR1 by calling REST APIs. Each entity has a different endpoint.\u003Cbr\u003EContoso has been using MAR1 for one year. Data from prior years is stored in Parquet files in an Amazon Simple Storage Service (Amazon S3) bucket. There are 12 files that range in size from 300 MB to 900 MB and relate to email interactions.\u003Cbr\u003EExisting Environment. Product Data\u003Cbr\u003EPOS1 contains a product list and related data. The data comes from the following three tables:\u003Cbr\u003EProducts\u003Cbr\u003EProductCategories\u003Cbr\u003EProductSubcategories\u003Cbr\u003EIn the data, products are related to product subcategories, and subcategories are related to product categories.\u003Cbr\u003EExisting Environment. Azure\u003Cbr\u003EContoso has a Microsoft Entra tenant that has the following mail-enabled security groups:\u003Cbr\u003EDataAnalysts: Contains the data analysts\u003Cbr\u003EDataEngineers: Contains the data engineers\u003Cbr\u003EContoso has an Azure subscription.\u003Cbr\u003EThe company has an existing Azure DevOps organization and creates a new project for repositories that relate to Fabric.\u003Cbr\u003EExisting Environment. User Problems\u003Cbr\u003EThe VP of marketing at Contoso requires analysis on the effectiveness of different types of email content. It typically takes a week to manually compile and analyze the data. Contoso wants to reduce the time to less than one day by using Fabric.\u003Cbr\u003EThe data engineering team has successfully exported data from MAR1. The team experiences transient connectivity errors, which causes the data exports to fail.\u003Cbr\u003ERequirements. Planned Changes\u003Cbr\u003EContoso plans to create the following two lakehouses:\u003Cbr\u003ELakehouse1: Will store both raw and cleansed data from the sources\u003Cbr\u003ELakehouse2: Will serve data in a dimensional model to users for analytical queries Additional items will be added to facilitate data ingestion and transformation.\u003Cbr\u003EContoso plans to use Azure Repos for source control in Fabric.\u003Cbr\u003ERequirements. Technical Requirements\u003Cbr\u003EThe new lakehouses must follow a medallion architecture by using the following three layers: bronze, silver, and gold. There will be extensive data cleansing required to populate the MAR1 data in the silver layer, including deduplication, the handling of missing values, and the standardizing of capitalization.\u003Cbr\u003EEach layer must be fully populated before moving on to the next layer. If any step in populating the lakehouses fails, an email must be sent to the data engineers.\u003Cbr\u003EData imports must run simultaneously, when possible.\u003Cbr\u003EThe use of email data from the Amazon S3 bucket must meet the following requirements:\u003Cbr\u003EMinimize egress costs associated with cross-cloud data access.\u003Cbr\u003EPrevent saving a copy of the raw data in the lakehouses.\u003Cbr\u003EItems that relate to data ingestion must meet the following requirements:\u003Cbr\u003EThe items must be source controlled alongside other workspace items.\u003Cbr\u003EIngested data must land in the bronze layer of Lakehouse1 in the Delta format.\u003Cbr\u003ENo changes other than changes to the file formats must be implemented before the data lands in the bronze layer.\u003Cbr\u003EDevelopment effort must be minimized and a built-in connection must be used to import the source data.\u003Cbr\u003EIn the event of a connectivity error, the ingestion processes must attempt the connection again.\u003Cbr\u003ELakehouses, data pipelines, and notebooks must be stored in WorkspaceA. Semantic models, reports, and dataflows must be stored in WorkspaceB.\u003Cbr\u003EOnce a week, old files that are no longer referenced by a Delta table log must be removed.\u003Cbr\u003ERequirements. Data Transformation\u003Cbr\u003EIn the POS1 product data, ProductID values are unique. The product dimension in the gold layer must include only active products from product list. Active products are identified by an IsActive value of 1.\u003Cbr\u003ESome product categories and subcategories are NOT assigned to any product. They are NOT analytically relevant and must be omitted from the product dimension in the gold layer.\u003Cbr\u003ERequirements. Data Security\u003Cbr\u003ESecurity in Fabric must meet the following requirements:\u003Cbr\u003EThe data engineers must have read and write access to all the lakehouses, including the underlying files.\u003Cbr\u003EThe data analysts must only have read access to the Delta tables in the gold layer.\u003Cbr\u003EThe data analysts must NOT have access to the data in the bronze and silver layers.\u003Cbr\u003EThe data engineers must be able to commit changes to source control in WorkspaceA.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 4 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-4-discussion-p1179611.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 4,
    "QuestionText": "Exhibit.\u003Cbr\u003E\u003Cimg src=\u0022images/83e414b15e0a4605b2a93236b983dd32_question_1.jpg\u0022\u003E\u003Cbr\u003EYou have a Fabric workspace that contains a write-intensive warehouse named DW1. DW1 stores staging tables that are used to load a dimensional model. The tables are often read once, dropped, and then recreated to process new data.\u003Cbr\u003EYou need to minimize the load time of DW1.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Disable V-Order.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Create statistics.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Enable V-O-der.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Drop statistics."
    ],
    "SuggestedAnswer": "C",
    "ExplanationHtml": "",
    "QuestionImages": [
      "images/83e414b15e0a4605b2a93236b983dd32_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 4 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-4-discussion-p1160732.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 4,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a KQL database that contains two tables named Stream and Reference. Stream contains streaming data in the following format.\u003Cbr\u003E\u003Cimg src=\u0022images/9c99717a9325460889571d4b5ddea6a9_question_1.jpg\u0022\u003E\u003Cbr\u003EReference contains reference data in the following format.\u003Cbr\u003E\u003Cimg src=\u0022images/9c99717a9325460889571d4b5ddea6a9_question_2.jpg\u0022\u003E\u003Cbr\u003EBoth tables contain millions of rows.\u003Cbr\u003EYou have the following KQL queryset.\u003Cbr\u003E\u003Cimg src=\u0022images/9c99717a9325460889571d4b5ddea6a9_question_3.jpg\u0022\u003E\u003Cbr\u003EYou need to reduce how long it takes to run the KQL queryset.\u003Cbr\u003ESolution: You add the make_list() function to the output columns.\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E No"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "Adding an aggregation like make_list() would require additional processing and memory, which could make the query slower.",
    "QuestionImages": [
      "images/9c99717a9325460889571d4b5ddea6a9_question_1.jpg",
      "images/9c99717a9325460889571d4b5ddea6a9_question_2.jpg",
      "images/9c99717a9325460889571d4b5ddea6a9_question_3.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 5 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-5-discussion-p1207370.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 5,
    "QuestionText": "You need to recommend a method to populate the POS1 data to the lakehouse medallion layers.\u003Cbr\u003EWhat should you recommend for each layer? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/a9705e412c264731a4a16d598ea172d1_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/a9705e412c264731a4a16d598ea172d1_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003EA screenshot of a computer Description automatically generated\u003Cbr\u003E\u003Cimg src=\u0022images/a9705e412c264731a4a16d598ea172d1_answer_2.jpg\u0022\u003E\u003Cbr\u003EBronze Layer: A pipeline Copy activity\u003Cbr\u003EThe bronze layer is used to store raw, unprocessed data. The requirements specify that no transformations should be applied before landing the data in this layer. Using a pipeline Copy activity ensures minimal development effort, built-in connectors, and the ability to ingest the data directly into the Delta format in the bronze layer.\u003Cbr\u003ESilver Layer: A notebook\u003Cbr\u003EThe silver layer involves extensive data cleansing (deduplication, handling missing values, and standardizing capitalization). A notebook provides the flexibility to implement complex transformations and is well-suited for this task.",
    "QuestionImages": [
      "images/a9705e412c264731a4a16d598ea172d1_question_1.jpg"
    ],
    "AnswerImages": [
      "images/a9705e412c264731a4a16d598ea172d1_answer_1.jpg",
      "images/a9705e412c264731a4a16d598ea172d1_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 5 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-5-discussion-p1196968.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 5,
    "QuestionText": "You have a Fabric workspace named Workspace1 that contains a warehouse named Warehouse2. A team of data analysts has Viewer role access to Workspace1. You create a table by running the following statement.\u003Cbr\u003E\u003Cimg src=\u0022images/d4c68017079a4eabb92f5f0eb95084ac_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to ensure that the team can view only the first two characters and the last four characters of the Creditcard attribute.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/d4c68017079a4eabb92f5f0eb95084ac_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/d4c68017079a4eabb92f5f0eb95084ac_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/d4c68017079a4eabb92f5f0eb95084ac_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/d4c68017079a4eabb92f5f0eb95084ac_question_1.jpg",
      "images/d4c68017079a4eabb92f5f0eb95084ac_question_2.jpg"
    ],
    "AnswerImages": [
      "images/d4c68017079a4eabb92f5f0eb95084ac_answer_1.jpg",
      "images/d4c68017079a4eabb92f5f0eb95084ac_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 6 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-6-discussion-p1144080.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 6,
    "QuestionText": "You have a Fabric workspace.\u003Cbr\u003EYou are debugging a statement and discover the following issues:\u003Cbr\u003EYou need to resolve the issues. The solution must ensure that the data types of the results are retained. The results can contain blank cells.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/13eae2c7b8d9473faad541713f12e419_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/13eae2c7b8d9473faad541713f12e419_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/13eae2c7b8d9473faad541713f12e419_question_1.jpg"
    ],
    "AnswerImages": [
      "images/13eae2c7b8d9473faad541713f12e419_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 12 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-12-discussion-p1208794.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 12,
    "QuestionText": "You plan to process the following three datasets by using Fabric:\u003Cbr\u003E* Dataset1: This dataset will be added to Fabric and will have a unique primary key between the source and the destination. The unique primary key will be an integer and will start from 1 and have an increment of 1.\u003Cbr\u003E* Dataset2: This dataset contains semi-structured data that uses bulk data transfer. The dataset must be handled in one process between the source and the destination. The data transformation process will include the use of custom visuals to understand and work with the dataset in development mode.\u003Cbr\u003E* Dataset3. This dataset is in a takehouse. The data will be bulk loaded. The data transformation process will include row-based windowing functions during the loading process.\u003Cbr\u003EYou need to identify which type of item to use for the datasets. The solution must minimize development effort and use built-in functionality, when possible. What should you identify for each dataset? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/b52d933a940944708d2d82752b87d188_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/b52d933a940944708d2d82752b87d188_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/b52d933a940944708d2d82752b87d188_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/b52d933a940944708d2d82752b87d188_question_1.jpg"
    ],
    "AnswerImages": [
      "images/b52d933a940944708d2d82752b87d188_answer_1.jpg",
      "images/b52d933a940944708d2d82752b87d188_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 12 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-12-discussion-p1185507.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 12,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a Fabric eventstream that loads data into a table named Bike_Location in a KQL database. The table contains the following columns:\u003Cbr\u003EBikepointID\u003Cbr\u003EStreet\u003Cbr\u003ENeighbourhood\u003Cbr\u003ENo_Bikes\u003Cbr\u003ENo_Empty_Docks\u003Cbr\u003ETimestamp\u003Cbr\u003EYou need to apply transformation and filter logic to prepare the data for consumption. The solution must return data for a neighbourhood named Sands End when No_Bikes is at least 15. The results must be ordered by No_Bikes in ascending order.\u003Cbr\u003ESolution: You use the following code segment:\u003Cbr\u003E\u003Cimg src=\u0022images/ecc01a12241a47e6be32b69af6d8e11e_question_1.jpg\u0022\u003E\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E no"
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "Filter Condition: It correctly filters rows where Neighbourhood is \u0022Sands End\u0022 and No_Bikes is greater than or equal to 15.\u003Cbr\u003ESorting: The sorting is explicitly done by No_Bikes in ascending order using sort by No_Bikes asc.\u003Cbr\u003EProjection: It projects the required columns (BikepointID, Street, Neighbourhood, No_Bikes, No_Empty_Docks, Timestamp), which minimizes the data returned for consumption.",
    "QuestionImages": [
      "images/ecc01a12241a47e6be32b69af6d8e11e_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 13 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-13-discussion-p1201026.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 13,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou are processing streaming data from an external data provider.\u003Cbr\u003EYou have the following code segment.\u003Cbr\u003E\u003Cimg src=\u0022images/045b61ba3e1d4f5e9a7ce6f3d668ab62_question_1.jpg\u0022\u003E\u003Cbr\u003EFor each of the following statements, select Yes if the statement is true. Otherwise, select No.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/045b61ba3e1d4f5e9a7ce6f3d668ab62_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/045b61ba3e1d4f5e9a7ce6f3d668ab62_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/045b61ba3e1d4f5e9a7ce6f3d668ab62_answer_2.jpg\u0022\u003E\u003Cbr\u003ELitware from New York will be displayed at the top of the result set - Yes The data is sorted first by Location in descending order and then by UnitsSold in descending order. Since\u003Cbr\u003E\u0022New York\u0022 is alphabetically the last Location, it will appear first in the result set. Within \u0022New York\u0022, Litware has the highest UnitsSold (1000), so it will be displayed at the top.\u003Cbr\u003EFabrikam in Seattle will have value = 2 in the Rank column - No\u003Cbr\u003EThe row_rank_dense function assigns dense ranks based on UnitsSold within each location. In \u0022Seattle\u0022:\u003Cbr\u003EContoso has UnitsSold = 300 # Rank 1\u003Cbr\u003ELitware has UnitsSold = 100 # Rank 2\u003Cbr\u003EFabrikam also has UnitsSold = 100, so it shares the same rank (2) as Litware.\u003Cbr\u003ELitware in San Francisco will have the same value in the Rank column as Litware in New York - No The rank is calculated separately for each location. In \u0022San Francisco\u0022:\u003Cbr\u003EBoth Relecloud and Litware have UnitsSold = 500, so they share the same rank (1).\u003Cbr\u003EIn \u0022New York\u0022, Litware has the highest UnitsSold = 1000 # Rank 1.\u003Cbr\u003ESince ranks are calculated independently for each location, Litware in San Francisco does not share the same rank as Litware in New York.",
    "QuestionImages": [
      "images/045b61ba3e1d4f5e9a7ce6f3d668ab62_question_1.jpg",
      "images/045b61ba3e1d4f5e9a7ce6f3d668ab62_question_2.jpg"
    ],
    "AnswerImages": [
      "images/045b61ba3e1d4f5e9a7ce6f3d668ab62_answer_1.jpg",
      "images/045b61ba3e1d4f5e9a7ce6f3d668ab62_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 13 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-13-discussion-p1198998.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 13,
    "QuestionText": "You have two Fabric notebooks named Load_Salesperson and Load_Orders that read data from Parquet files in a lakehouse. Load_Salesperson writes to a Delta table named dim_salesperson. Load.Orders writes to a Delta table named fact_orders and is dependent on the successful execution of Load_Salesperson.\u003Cbr\u003EYou need to implement a pattern to dynamically execute Load_Salesperson and Load_Orders in the appropriate order by using a notebook.\u003Cbr\u003EHow should you complete the code? To answer, drag the appropriate values the correct targets. Each value may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/f09a6086784b4066ab76c8c2c6db570f_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/f09a6086784b4066ab76c8c2c6db570f_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/f09a6086784b4066ab76c8c2c6db570f_answer_2.jpg\u0022\u003E\u003Cbr\u003ETopic 2, Contoso, LtdCase Study\u003Cbr\u003EThis is a case study. Case studies are not timed separately. You can use as much exam time as you would like to complete each case. However, there may be additional case studies and sections on this exam. You must manage your time to ensure that you are able to complete all questions included on this exam in the time provided.\u003Cbr\u003ETo answer the questions included in a case study, you will need to reference information that is provided in the case study. Case studies might contain exhibits and other resources that provide more information about the scenario that is described in the case study. Each question is independent of the other questions in this case study.\u003Cbr\u003EAt the end of this case study, a review screen will appear. This screen allows you to review your answers and to make changes before you move to the next section of the exam. After you begin a new section, you cannot return to this section.\u003Cbr\u003ETo start the case study\u003Cbr\u003ETo display the first question in this case study, click the Next button. Use the buttons in the left pane to explore the content of the case study before you answer the questions. Clicking these buttons displays information such as business requirements, existing environment, and problem statements. If the case study has an All Information tab, note that the information displayed is identical to the information displayed on the subsequent tabs. When you are ready to answer a question, click the Question button to return to the question.\u003Cbr\u003EOverview. Company Overview\u003Cbr\u003EContoso, Ltd. is an online retail company that wants to modernize its analytics platform by moving to Fabric.\u003Cbr\u003EThe company plans to begin using Fabric for marketing analytics.\u003Cbr\u003EOverview. IT Structure\u003Cbr\u003EThe company\u0027s IT department has a team of data analysts and a team of data engineers that use analytics systems.\u003Cbr\u003EThe data engineers perform the ingestion, transformation, and loading of data. They prefer to use Python or SQL to transform the data.\u003Cbr\u003EThe data analysts query data and create semantic models and reports. They are qualified to write queries in Power Query and T-SQL.\u003Cbr\u003EExisting Environment. Fabric\u003Cbr\u003EContoso has an F64 capacity named Cap1. All Fabric users are allowed to create items.\u003Cbr\u003EContoso has two workspaces named WorkspaceA and WorkspaceB that currently use Pro license mode.\u003Cbr\u003EExisting Environment. Source Systems\u003Cbr\u003EContoso has a point of sale (POS) system named POS1 that uses an instance of SQL Server on Azure Virtual Machines in the same Microsoft Entra tenant as Fabric. The host virtual machine is on a private virtual network that has public access blocked. POS1 contains all the sales transactions that were processed on the company\u0027s website.\u003Cbr\u003EThe company has a software as a service (SaaS) online marketing app named MAR1. MAR1 has seven entities. The entities contain data that relates to email open rates and interaction rates, as well as website interactions. The data can be exported from MAR1 by calling REST APIs. Each entity has a different endpoint.\u003Cbr\u003EContoso has been using MAR1 for one year. Data from prior years is stored in Parquet files in an Amazon Simple Storage Service (Amazon S3) bucket. There are 12 files that range in size from 300 MB to 900 MB and relate to email interactions.\u003Cbr\u003EExisting Environment. Product Data\u003Cbr\u003EPOS1 contains a product list and related data. The data comes from the following three tables:\u003Cbr\u003EProducts\u003Cbr\u003EProductCategories\u003Cbr\u003EProductSubcategories\u003Cbr\u003EIn the data, products are related to product subcategories, and subcategories are related to product categories.\u003Cbr\u003EExisting Environment. Azure\u003Cbr\u003EContoso has a Microsoft Entra tenant that has the following mail-enabled security groups:\u003Cbr\u003EDataAnalysts: Contains the data analysts\u003Cbr\u003EDataEngineers: Contains the data engineers\u003Cbr\u003EContoso has an Azure subscription.\u003Cbr\u003EThe company has an existing Azure DevOps organization and creates a new project for repositories that relate to Fabric.\u003Cbr\u003EExisting Environment. User Problems\u003Cbr\u003EThe VP of marketing at Contoso requires analysis on the effectiveness of different types of email content. It typically takes a week to manually compile and analyze the data. Contoso wants to reduce the time to less than one day by using Fabric.\u003Cbr\u003EThe data engineering team has successfully exported data from MAR1. The team experiences transient connectivity errors, which causes the data exports to fail.\u003Cbr\u003ERequirements. Planned Changes\u003Cbr\u003EContoso plans to create the following two lakehouses:\u003Cbr\u003ELakehouse1: Will store both raw and cleansed data from the sources\u003Cbr\u003ELakehouse2: Will serve data in a dimensional model to users for analytical queries Additional items will be added to facilitate data ingestion and transformation.\u003Cbr\u003EContoso plans to use Azure Repos for source control in Fabric.\u003Cbr\u003ERequirements. Technical Requirements\u003Cbr\u003EThe new lakehouses must follow a medallion architecture by using the following three layers: bronze, silver, and gold. There will be extensive data cleansing required to populate the MAR1 data in the silver layer, including deduplication, the handling of missing values, and the standardizing of capitalization.\u003Cbr\u003EEach layer must be fully populated before moving on to the next layer. If any step in populating the lakehouses fails, an email must be sent to the data engineers.\u003Cbr\u003EData imports must run simultaneously, when possible.\u003Cbr\u003EThe use of email data from the Amazon S3 bucket must meet the following requirements:\u003Cbr\u003EMinimize egress costs associated with cross-cloud data access.\u003Cbr\u003EPrevent saving a copy of the raw data in the lakehouses.\u003Cbr\u003EItems that relate to data ingestion must meet the following requirements:\u003Cbr\u003EThe items must be source controlled alongside other workspace items.\u003Cbr\u003EIngested data must land in the bronze layer of Lakehouse1 in the Delta format.\u003Cbr\u003ENo changes other than changes to the file formats must be implemented before the data lands in the bronze layer.\u003Cbr\u003EDevelopment effort must be minimized and a built-in connection must be used to import the source data.\u003Cbr\u003EIn the event of a connectivity error, the ingestion processes must attempt the connection again.\u003Cbr\u003ELakehouses, data pipelines, and notebooks must be stored in WorkspaceA. Semantic models, reports, and dataflows must be stored in WorkspaceB.\u003Cbr\u003EOnce a week, old files that are no longer referenced by a Delta table log must be removed.\u003Cbr\u003ERequirements. Data Transformation\u003Cbr\u003EIn the POS1 product data, ProductID values are unique. The product dimension in the gold layer must include only active products from product list. Active products are identified by an IsActive value of 1.\u003Cbr\u003ESome product categories and subcategories are NOT assigned to any product. They are NOT analytically relevant and must be omitted from the product dimension in the gold layer.\u003Cbr\u003ERequirements. Data Security\u003Cbr\u003ESecurity in Fabric must meet the following requirements:\u003Cbr\u003EThe data engineers must have read and write access to all the lakehouses, including the underlying files.\u003Cbr\u003EThe data analysts must only have read access to the Delta tables in the gold layer.\u003Cbr\u003EThe data analysts must NOT have access to the data in the bronze and silver layers.\u003Cbr\u003EThe data engineers must be able to commit changes to source control in WorkspaceA.",
    "QuestionImages": [
      "images/f09a6086784b4066ab76c8c2c6db570f_question_1.jpg"
    ],
    "AnswerImages": [
      "images/f09a6086784b4066ab76c8c2c6db570f_answer_1.jpg",
      "images/f09a6086784b4066ab76c8c2c6db570f_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 14 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-14-discussion-p1316431.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 14,
    "QuestionText": "Exhibit.\u003Cbr\u003E\u003Cimg src=\u0022images/a71570f2bfa9462c85f29fa1a4c5d050_question_1.jpg\u0022\u003E\u003Cbr\u003EYou have a Fabric workspace that contains a write-intensive warehouse named DW1. DW1 stores staging tables that are used to load a dimensional model. The tables are often read once, dropped, and then recreated to process new data.\u003Cbr\u003EYou need to minimize the load time of DW1.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Disable V-Order.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Create statistics.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Enable V-O-der.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Drop statistics."
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "",
    "QuestionImages": [
      "images/a71570f2bfa9462c85f29fa1a4c5d050_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 14 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-14-discussion-p1147533.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 14,
    "QuestionText": "You have two Fabric notebooks named Load_Salesperson and Load_Orders that read data from Parquet files in a lakehouse. Load_Salesperson writes to a Delta table named dim_salesperson. Load.Orders writes to a Delta table named fact_orders and is dependent on the successful execution of Load_Salesperson.\u003Cbr\u003EYou need to implement a pattern to dynamically execute Load_Salesperson and Load_Orders in the appropriate order by using a notebook.\u003Cbr\u003EHow should you complete the code? To answer, drag the appropriate values the correct targets. Each value may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/1387785cbaa14c20b8cf1660d99d1a0d_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/1387785cbaa14c20b8cf1660d99d1a0d_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/1387785cbaa14c20b8cf1660d99d1a0d_question_1.jpg"
    ],
    "AnswerImages": [
      "images/1387785cbaa14c20b8cf1660d99d1a0d_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 16 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-16-discussion-p1145179.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 16,
    "QuestionText": "You have a Fabric workspace named Workspace1 that contains a warehouse named DW1 and a data pipeline named Pipeline1.\u003Cbr\u003EYou plan to add a user named User3 to Workspace1.\u003Cbr\u003EYou need to ensure that User3 can perform the following actions:\u003Cbr\u003EView all the items in Workspace1.\u003Cbr\u003EUpdate the tables in DW1.\u003Cbr\u003EThe solution must follow the principle of least privilege.\u003Cbr\u003EYou already assigned the appropriate object-level permissions to DW1.\u003Cbr\u003EWhich workspace role should you assign to User3?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Admin",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Member",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Viewer",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Contributor"
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "To ensure User3 can view all items in Workspace1 and update the tables in DW1, the most appropriate workspace role to assign is the Contributor role. This role allows User3 to:\u003Cbr\u003EView all items in Workspace1: The Contributor role provides the ability to view all objects within the workspace, such as data pipelines, warehouses, and other resources.\u003Cbr\u003EUpdate the tables in DW1: The Contributor role allows User3 to modify or update resources within the workspace, including the tables in DW1, assuming that appropriate object-level permissions are set for the warehouse.\u003Cbr\u003EThis role adheres to the principle of least privilege, as it provides the necessary permissions without granting broader administrative rights.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 21 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-21-discussion-p1148547.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 21,
    "QuestionText": "You have a Fabric eventhouse that contains a KQL database. The database contains a table named TaxiData. The following is a sample of the data in TaxiData.\u003Cbr\u003E\u003Cimg src=\u0022images/ae5f3541a53c44b38f6393ff07d70d26_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to build two KQL queries. The solution must meet the following requirements:\u003Cbr\u003EHow should you complete each query? To answer, drag the appropriate values the correct targets. Each value may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/ae5f3541a53c44b38f6393ff07d70d26_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/ae5f3541a53c44b38f6393ff07d70d26_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/ae5f3541a53c44b38f6393ff07d70d26_question_1.jpg",
      "images/ae5f3541a53c44b38f6393ff07d70d26_question_2.jpg"
    ],
    "AnswerImages": [
      "images/ae5f3541a53c44b38f6393ff07d70d26_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 22 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-22-discussion-p1181677.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 22,
    "QuestionText": "Your company has a team of developers. The team creates Python libraries of reusable code that is used to transform data.\u003Cbr\u003EYou create a Fabric workspace name Workspace1 that will be used to develop extract, transform, and load (ETL) solutions by using notebooks.\u003Cbr\u003EYou need to ensure that the libraries are available by default to new notebooks in Workspace1.\u003Cbr\u003EWhich three actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.\u003Cbr\u003E\u003Cimg src=\u0022images/4c0ec2542841486a80432fb1b32603f0_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/4c0ec2542841486a80432fb1b32603f0_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/4c0ec2542841486a80432fb1b32603f0_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/4c0ec2542841486a80432fb1b32603f0_question_1.jpg"
    ],
    "AnswerImages": [
      "images/4c0ec2542841486a80432fb1b32603f0_answer_1.jpg",
      "images/4c0ec2542841486a80432fb1b32603f0_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 24 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-24-discussion-p1157658.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 24,
    "QuestionText": "You have three users named User1, User2, and User3.\u003Cbr\u003EYou have the Fabric workspaces shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/78f498531e1d4526a65eedfae444f8e2_question_1.jpg\u0022\u003E\u003Cbr\u003EYou have a security group named Group1 that contains User1 and User3.\u003Cbr\u003EThe Fabric admin creates the domains shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/78f498531e1d4526a65eedfae444f8e2_question_2.jpg\u0022\u003E\u003Cbr\u003EUser1 creates a new workspace named Workspace3.\u003Cbr\u003EYou add Group1 to the default domain of Domain1.\u003Cbr\u003EFor each of the following statements, select Yes if the statement is true. Otherwise, select No.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/78f498531e1d4526a65eedfae444f8e2_question_3.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/78f498531e1d4526a65eedfae444f8e2_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/78f498531e1d4526a65eedfae444f8e2_question_1.jpg",
      "images/78f498531e1d4526a65eedfae444f8e2_question_2.jpg",
      "images/78f498531e1d4526a65eedfae444f8e2_question_3.jpg"
    ],
    "AnswerImages": [
      "images/78f498531e1d4526a65eedfae444f8e2_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 24 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-24-discussion-p1143067.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 24,
    "QuestionText": "You have a Fabric workspace that contains a warehouse named Warehouse1.\u003Cbr\u003EIn Warehouse1, you create a table named DimCustomer by running the following statement.\u003Cbr\u003E\u003Cimg src=\u0022images/a1ca95e3cb024010a02a361ca8cab49d_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to set the Customerkey column as a primary key of the DimCustomer table.\u003Cbr\u003EWhich three code segments should you run in sequence? To answer, move the appropriate code segments from the list of code segments to the answer area and arrange them in the correct order.\u003Cbr\u003E\u003Cimg src=\u0022images/a1ca95e3cb024010a02a361ca8cab49d_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/a1ca95e3cb024010a02a361ca8cab49d_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/a1ca95e3cb024010a02a361ca8cab49d_question_1.jpg",
      "images/a1ca95e3cb024010a02a361ca8cab49d_question_2.jpg"
    ],
    "AnswerImages": [
      "images/a1ca95e3cb024010a02a361ca8cab49d_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 25 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-25-discussion-p1167051.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 25,
    "QuestionText": "You have a Fabric deployment pipeline that uses three workspaces named Dev, Test, and Prod.\u003Cbr\u003EYou need to deploy an eventhouse as part of the deployment process.\u003Cbr\u003EWhat should you use to add the eventhouse to the deployment process?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E GitHub Actions",
      "\u003Cstrong\u003EB.\u003C/strong\u003E a deployment pipeline",
      "\u003Cstrong\u003EC.\u003C/strong\u003E an Azure DevOps pipeline"
    ],
    "SuggestedAnswer": "C",
    "ExplanationHtml": "A deployment pipeline in Fabric is designed to automate the process of deploying assets (such as reports, datasets, eventhouses, and other objects) between environments like Dev, Test, and Prod. Since you need to deploy an eventhouse as part of the deployment process, a deployment pipeline is the appropriate tool to move this asset through the different stages of your environment.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 25 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-25-discussion-p1158563.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 25,
    "QuestionText": "You have a Fabric .\u003Cbr\u003EIn Warehouse1, you create a table named DimCustomer by running the following statement.\u003Cbr\u003E\u003Cimg src=\u0022images/061c5b3043b341e1b44048d5712c1a5c_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to set the Customerkey column as a primary key of the DimCustomer table.\u003Cbr\u003EWhich three code segments should you run in sequence? To answer, move the appropriate code segments from the list of code segments to the answer area and arrange them in the correct order.\u003Cbr\u003E\u003Cimg src=\u0022images/061c5b3043b341e1b44048d5712c1a5c_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/061c5b3043b341e1b44048d5712c1a5c_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/061c5b3043b341e1b44048d5712c1a5c_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/061c5b3043b341e1b44048d5712c1a5c_question_1.jpg",
      "images/061c5b3043b341e1b44048d5712c1a5c_question_2.jpg"
    ],
    "AnswerImages": [
      "images/061c5b3043b341e1b44048d5712c1a5c_answer_1.jpg",
      "images/061c5b3043b341e1b44048d5712c1a5c_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 26 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-26-discussion-p1284341.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 26,
    "QuestionText": "You have a Fabric workspace named Workspace1 that contains a warehouse named Warehouse1.\u003Cbr\u003EYou plan to deploy Warehouse1 to a new workspace named Workspace2.\u003Cbr\u003EAs part of the deployment process, you need to verify whether Warehouse1 contains invalid references. The solution must minimize development effort.\u003Cbr\u003EWhat should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E a database project",
      "\u003Cstrong\u003EB.\u003C/strong\u003E a deployment pipeline",
      "\u003Cstrong\u003EC.\u003C/strong\u003E a T-SQL script",
      "\u003Cstrong\u003ED.\u003C/strong\u003E a Python script"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 28 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-28-discussion-p1175541.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 28,
    "QuestionText": "You have two Fabric workspaces named Workspace1 and Workspace2.\u003Cbr\u003EYou have a Fabric deployment pipeline named deployPipeline1 that deploys items from Workspace1 to Workspace2. DeployPipeline1 contains all the items in Workspace1.\u003Cbr\u003EYou recently modified the items in Workspaces1.\u003Cbr\u003EThe workspaces currently contain the items shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/3bb738e54b45413c9aa5c31fa0808aa4_question_1.jpg\u0022\u003E\u003Cbr\u003EItems in Workspace1 that have the same name as items in Workspace2 are currently paired.\u003Cbr\u003EYou need to ensure that the items in Workspace1 overwrite the corresponding items in Workspace2. The solution must minimize effort.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Delete all the items in Workspace2, and then run deployPipeline1.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Rename each item in Workspace2 to have the same name as the items in Workspace1.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Back up the items in Workspace2, and then run deployPipeline1.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Run deployPipeline1 without modifying the items in Workspace2."
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "When running a deployment pipeline in Fabric, if the items in Workspace1 are paired with the corresponding items in Workspace2 (based on the same name), the deployment pipeline will automatically overwrite the existing items in Workspace2 with the modified items from Workspace1. There\u0027s no need to delete, rename, or back up items manually unless you need to keep versions. By simply running deployPipeline1, the pipeline will handle overwriting the existing items in Workspace2 based on the pairing, ensuring the latest version of the items is deployed with minimal effort.",
    "QuestionImages": [
      "images/3bb738e54b45413c9aa5c31fa0808aa4_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 29 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-29-discussion-p1199438.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 29,
    "QuestionText": "You have a Google Cloud Storage (GCS) container named storage1 that contains the files shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/7762413ab2cb4bb891b367cd0769c013_question_1.jpg\u0022\u003E\u003Cbr\u003EYou have a Fabric workspace named Workspace1 that has the cache for shortcuts enabled. Workspace1 contains a lakehouse named Lakehouse1. Lakehouse1 has the shortcuts shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/7762413ab2cb4bb891b367cd0769c013_question_2.jpg\u0022\u003E\u003Cbr\u003EYou need to read data from all the shortcuts.\u003Cbr\u003EWhich shortcuts will retrieve data from the cache?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Stores only",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Products only",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Stores and Products only",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Products, Stores, and Trips",
      "\u003Cstrong\u003EE.\u003C/strong\u003E Trips only",
      "\u003Cstrong\u003EF.\u003C/strong\u003E Products and Trips only"
    ],
    "SuggestedAnswer": "C",
    "ExplanationHtml": "When reading data from shortcuts in Fabric (in this case, from a lakehouse like Lakehouse1), the cache for shortcuts helps by storing the data locally for quick access. The last accessed timestamp and the cache expiration rules determine whether data is fetched from the cache or from the source (Google Cloud Storage, in this case).\u003Cbr\u003EProducts: The ProductFile.parquet was last accessed 12 hours ago. Since the cache has data available for up to\u003Cbr\u003E12 hours, it is likely that this data will be retrieved from the cache, as it hasn\u0027t been too long since it was last accessed.\u003Cbr\u003EStores: The StoreFile.json was last accessed 4 hours ago, which is within the cache retention period.\u003Cbr\u003ETherefore, this data will also be retrieved from the cache.\u003Cbr\u003ETrips: The TripsFile.csv was last accessed 48 hours ago. Given that it\u0027s outside the typical caching window (assuming the cache has a maximum retention period of around 24 hours), it would not be retrieved from the cache. Instead, it will likely require a fresh read from the source.",
    "QuestionImages": [
      "images/7762413ab2cb4bb891b367cd0769c013_question_1.jpg",
      "images/7762413ab2cb4bb891b367cd0769c013_question_2.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 30 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-30-discussion-p1321102.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 30,
    "QuestionText": "You have three users named User1, User2, and User3.\u003Cbr\u003EYou have the Fabric workspaces shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/6031076e53f648a8ac81ec9c85a16175_question_1.jpg\u0022\u003E\u003Cbr\u003EYou have a security group named Group1 that contains User1 and User3.\u003Cbr\u003EThe Fabric admin creates the domains shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/6031076e53f648a8ac81ec9c85a16175_question_2.jpg\u0022\u003E\u003Cbr\u003EUser1 creates a new workspace named Workspace3.\u003Cbr\u003EYou add Group1 to the default domain of Domain1.\u003Cbr\u003EFor each of the following statements, select Yes if the statement is true. Otherwise, select No.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/6031076e53f648a8ac81ec9c85a16175_question_3.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/6031076e53f648a8ac81ec9c85a16175_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/6031076e53f648a8ac81ec9c85a16175_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/6031076e53f648a8ac81ec9c85a16175_question_1.jpg",
      "images/6031076e53f648a8ac81ec9c85a16175_question_2.jpg",
      "images/6031076e53f648a8ac81ec9c85a16175_question_3.jpg"
    ],
    "AnswerImages": [
      "images/6031076e53f648a8ac81ec9c85a16175_answer_1.jpg",
      "images/6031076e53f648a8ac81ec9c85a16175_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 30 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-30-discussion-p1194435.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 30,
    "QuestionText": "You need to ensure that the data engineers are notified if any step in populating the lakehouses fails. The solution must meet the technical requirements and minimize development effort.\u003Cbr\u003EWhat should you use? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/d73daa3dec0144a3b5ee0ff5049252ea_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/d73daa3dec0144a3b5ee0ff5049252ea_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/d73daa3dec0144a3b5ee0ff5049252ea_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/d73daa3dec0144a3b5ee0ff5049252ea_question_1.jpg"
    ],
    "AnswerImages": [
      "images/d73daa3dec0144a3b5ee0ff5049252ea_answer_1.jpg",
      "images/d73daa3dec0144a3b5ee0ff5049252ea_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 31 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-31-discussion-p1139180.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 31,
    "QuestionText": "You have a Fabric workspace that contains a warehouse named Warehouse1.\u003Cbr\u003EWhile monitoring Warehouse1, you discover that query performance has degraded during the last 60 minutes.\u003Cbr\u003EYou need to isolate all the queries that were run during the last 60 minutes. The results must include the username of the users that submitted the queries and the query statements. What should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Query activity",
      "\u003Cstrong\u003EB.\u003C/strong\u003E views from the queryinsights schema",
      "\u003Cstrong\u003EC.\u003C/strong\u003E the sys.dm_exec_requests dynamic management view",
      "\u003Cstrong\u003ED.\u003C/strong\u003E the Microsoft Fabric Capacity Metrics app"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 32 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-32-discussion-p1188982.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 32,
    "QuestionText": "You need to ensure that processes for the bronze and silver layers run in isolation How should you configure the Apache Spark settings?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Modify the number of executors.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Set the default environment.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Disable high concurrency.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Create a custom pool."
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 33 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-33-discussion-p1298456.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 33,
    "QuestionText": "You have a Fabric data warehouse that contains the following tables.\u003Cbr\u003E\u003Cimg src=\u0022images/f104d40df36d4c6d8c2df98df6daa19d_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to refresh the tables by using an automated pipeline. The solution must ensure that table updates occur in the correct order to maintain referential integrity.\u003Cbr\u003EWhich two tables should you refresh first? Each correct answer presents part of the solution.\u003Cbr\u003ENOTE: Each correct selection is worth one point.",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Factlnventory",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Dim Product",
      "\u003Cstrong\u003EC.\u003C/strong\u003E DimGeography",
      "\u003Cstrong\u003ED.\u003C/strong\u003E DimCustomer",
      "\u003Cstrong\u003EE.\u003C/strong\u003E FactSale"
    ],
    "SuggestedAnswer": "B,C",
    "ExplanationHtml": "",
    "QuestionImages": [
      "images/f104d40df36d4c6d8c2df98df6daa19d_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 34 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-34-discussion-p1179311.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 34,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a KQL database that contains two tables named Stream and Reference. Stream contains streaming data in the following format.\u003Cbr\u003E\u003Cimg src=\u0022images/3e4ed08f61d44895936e07415260ac4e_question_1.jpg\u0022\u003E\u003Cbr\u003EReference contains reference data in the following format.\u003Cbr\u003E\u003Cimg src=\u0022images/3e4ed08f61d44895936e07415260ac4e_question_2.jpg\u0022\u003E\u003Cbr\u003EBoth tables contain millions of rows.\u003Cbr\u003EYou have the following KQL queryset.\u003Cbr\u003E\u003Cimg src=\u0022images/3e4ed08f61d44895936e07415260ac4e_question_3.jpg\u0022\u003E\u003Cbr\u003EYou need to reduce how long it takes to run the KQL queryset.\u003Cbr\u003ESolution: You move the filter to line 02.\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E No"
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "Moving the filter to line 02: Filtering the Stream table before performing the join operation reduces the number of rows that need to be processed during the join. This is an effective optimization technique for queries involving large datasets.",
    "QuestionImages": [
      "images/3e4ed08f61d44895936e07415260ac4e_question_1.jpg",
      "images/3e4ed08f61d44895936e07415260ac4e_question_2.jpg",
      "images/3e4ed08f61d44895936e07415260ac4e_question_3.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 36 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-36-discussion-p1196009.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 36,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou need to troubleshoot the ad-hoc query issue.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/20c3c01638be4974ac630ab041aa694a_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/20c3c01638be4974ac630ab041aa694a_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003EA screenshot of a computer Description automatically generated\u003Cbr\u003E\u003Cimg src=\u0022images/20c3c01638be4974ac630ab041aa694a_answer_2.jpg\u0022\u003E\u003Cbr\u003ESELECT last_run_start_time, last_run_command: These fields will help identify the execution details of the long-running queries.\u003Cbr\u003EFROM queryinsights.long_running_queries: The correct solution is to check the long-running queries using the queryinsights.long_running_queries view, which provides insights into queries that take longer than expected to execute.\u003Cbr\u003EWHERE last_run_total_elapsed_time_ms \u0026gt; 7200000: This condition filters queries that took more than 2 hours to complete (7200000 milliseconds), which is relevant to the issue described.\u003Cbr\u003EAND number_of_failed_runs \u0026gt; 1: This condition is key for identifying queries that have failed more than once, helping to isolate the problematic queries that cause failures and need attention.",
    "QuestionImages": [
      "images/20c3c01638be4974ac630ab041aa694a_question_1.jpg"
    ],
    "AnswerImages": [
      "images/20c3c01638be4974ac630ab041aa694a_answer_1.jpg",
      "images/20c3c01638be4974ac630ab041aa694a_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 37 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-37-discussion-p1146128.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 37,
    "QuestionText": "DRAG DROP\u003Cbr\u003EYou have a Fabric eventhouse that contains a KQL database. The database contains a table named TaxiDat a. The following is a sample of the data in TaxiData.\u003Cbr\u003E\u003Cimg src=\u0022images/0c0d5c7d1f1b4a2190b1d47d2d32da8e_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to build two KQL queries. The solution must meet the following requirements:\u003Cbr\u003EOne of the queries must partition RunningTotalAmount by VendorID.\u003Cbr\u003EThe other query must create a column named FirstPickupDateTime that shows the first value of each hour from tpep_pickup_datetime partitioned by payment_type.\u003Cbr\u003EHow should you complete each query? To answer, drag the appropriate values the correct targets. Each value may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/0c0d5c7d1f1b4a2190b1d47d2d32da8e_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/0c0d5c7d1f1b4a2190b1d47d2d32da8e_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/0c0d5c7d1f1b4a2190b1d47d2d32da8e_question_1.jpg",
      "images/0c0d5c7d1f1b4a2190b1d47d2d32da8e_question_2.jpg"
    ],
    "AnswerImages": [
      "images/0c0d5c7d1f1b4a2190b1d47d2d32da8e_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 39 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-39-discussion-p1324988.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 39,
    "QuestionText": "You have a Fabric workspace that contains a warehouse named Warehouse1 Warehousel contains a table named DimCustomers. DimCustomers contains the following columns:\u003Cbr\u003E* CustomerName\u003Cbr\u003E* CustomerlD\u003Cbr\u003E* Birth Date\u003Cbr\u003E* Email\u003Cbr\u003EYou need to configure security to meet the following requirements:\u003Cbr\u003E* Birth Date in DimCustomer must be masked and display 1960-01-01\u003Cbr\u003E* Email in DimCustomer must be masked and display only the first leading character and the last five characters.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/9024b7816dd0406884dd4c209cd7adf9_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/9024b7816dd0406884dd4c209cd7adf9_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/9024b7816dd0406884dd4c209cd7adf9_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/9024b7816dd0406884dd4c209cd7adf9_question_1.jpg"
    ],
    "AnswerImages": [
      "images/9024b7816dd0406884dd4c209cd7adf9_answer_1.jpg",
      "images/9024b7816dd0406884dd4c209cd7adf9_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 39 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-39-discussion-p1299995.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 39,
    "QuestionText": "You have a Fabric workspace that contains a write intensive warehouse named DW1. DW1 stores staging tables that are used to load a dimensional model. The tables are often read once, dropped, and then recreated to process new data.\u003Cbr\u003EYou need to minimize load time of data from sources to staging tables in DW1.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Enable V Order.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Create statistics.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Disable V Order.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Drop statistics."
    ],
    "SuggestedAnswer": "C",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 40 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-40-discussion-p1323516.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 40,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou have a Fabric workspace.\u003Cbr\u003EYou are debugging a statement and discover the following issues:\u003Cbr\u003ESometimes, the statement fails to return all the expected rows.\u003Cbr\u003EThe PurchaseDate output column is NOT in the expected format of mmm dd, yy.\u003Cbr\u003EYou need to resolve the issues. The solution must ensure that the data types of the results are retained. The results can contain blank cells.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/7bd580c28f864bb6ac7a561017979c0a_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/7bd580c28f864bb6ac7a561017979c0a_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/7bd580c28f864bb6ac7a561017979c0a_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/7bd580c28f864bb6ac7a561017979c0a_question_1.jpg"
    ],
    "AnswerImages": [
      "images/7bd580c28f864bb6ac7a561017979c0a_answer_1.jpg",
      "images/7bd580c28f864bb6ac7a561017979c0a_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 41 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-41-discussion-p1183463.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 41,
    "QuestionText": "You have a Fabric workspace named Workspace1 that contains a notebook named Notebook1.\u003Cbr\u003EIn Workspace1, you create a new notebook named Notebook2.\u003Cbr\u003EYou need to ensure that you can attach Notebook2 to the same Apache Spark session as Notebook1.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Enable high concurrency for notebooks.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Enable dynamic allocation for the Spark pool.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Change the runtime version.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Increase the number of executors."
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "To ensure that Notebook2 can attach to the same Apache Spark session as Notebook1, you need to enable high concurrency for notebooks. High concurrency allows multiple notebooks to share a Spark session, enabling them to run within the same Spark context and thus share resources like cached data, session state, and compute capabilities. This is particularly useful when you need notebooks to run in sequence or together while leveraging shared resources.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 42 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-42-discussion-p1302415.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 42,
    "QuestionText": "You have a Fabric workspace that contains a data pipeline named Pipeline1 and a notebook named Notebook1. Pipeline1 contains an activity that is used to run Notebook1. Pipeline! is scheduled to run every\u003Cbr\u003E10 minutes.\u003Cbr\u003EYou receive an alert that Pipeline! failed during the notebook execution activity.\u003Cbr\u003EYou need to identify in which cell the failure occurred.\u003Cbr\u003EWhat should you do from Monitor in the Fabric admin center?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Select the entry for the notebook execution, and then select the logs.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Select the entry for the notebook execution, and then view the item snapshot.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Select the entity for the pipeline execution, and then view the activity run.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Select the entry for the pipeline execution, and then select the output."
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 43 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-43-discussion-p1216190.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 43,
    "QuestionText": "Exhibit.\u003Cbr\u003E\u003Cimg src=\u0022images/57a935b643084e25a1802f05e97dbfdb_question_1.jpg\u0022\u003E\u003Cbr\u003EYou have a Fabric workspace that contains a write-intensive warehouse named DW1. DW1 stores staging tables that are used to load a dimensional model. The tables are often read once, dropped, and then recreated to process new data.\u003Cbr\u003EYou need to minimize the load time of DW1.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Disable V-Order.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Create statistics.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Enable V-O-der.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Drop statistics."
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "",
    "QuestionImages": [
      "images/57a935b643084e25a1802f05e97dbfdb_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 44 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-44-discussion-p1213631.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 44,
    "QuestionText": "You need to schedule the population of the medallion layers to meet the technical requirements.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Schedule an Apache Spark job.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Schedule a notebook.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Schedule a data pipeline that calls other data pipelines.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Schedule multiple data pipelines."
    ],
    "SuggestedAnswer": "C",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 46 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-46-discussion-p1316058.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 46,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou have an Azure Event Hubs data source that contains weather data.\u003Cbr\u003EYou ingest the data from the data source by using an eventstream named Eventstream1. Eventstream1 uses a lakehouse as the destination.\u003Cbr\u003EYou need to batch ingest only rows from the data source where the City attribute has a value of Kansas. The filter must be added before the destination. The solution must minimize development effort.\u003Cbr\u003EWhat should you use for the data processor and filtering? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/1afc31c08e004127a5fc514de6515068_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/1afc31c08e004127a5fc514de6515068_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/1afc31c08e004127a5fc514de6515068_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/1afc31c08e004127a5fc514de6515068_question_1.jpg"
    ],
    "AnswerImages": [
      "images/1afc31c08e004127a5fc514de6515068_answer_1.jpg",
      "images/1afc31c08e004127a5fc514de6515068_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 47 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-47-discussion-p1300955.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 47,
    "QuestionText": "You need to ensure that the data engineers are notified if any step in populating the lakehouses fails. The solution must meet the technical requirements and minimize development effort.\u003Cbr\u003EWhat should you use? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/0194acb8fcea4f439176789ee0226ab6_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/0194acb8fcea4f439176789ee0226ab6_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/0194acb8fcea4f439176789ee0226ab6_answer_2.jpg\u0022\u003E\u003Cbr\u003ETopic 1, Contoso, LtdCase Study\u003Cbr\u003EThis is a case study. Case studies are not timed separately. You can use as much exam time as you would like to complete each case. However, there may be additional case studies and sections on this exam. You must manage your time to ensure that you are able to complete all questions included on this exam in the time provided.\u003Cbr\u003ETo answer the questions included in a case study, you will need to reference information that is provided in the case study. Case studies might contain exhibits and other resources that provide more information about the scenario that is described in the case study. Each question is independent of the other questions in this case study.\u003Cbr\u003EAt the end of this case study, a review screen will appear. This screen allows you to review your answers and to make changes before you move to the next section of the exam. After you begin a new section, you cannot return to this section.\u003Cbr\u003ETo start the case study\u003Cbr\u003ETo display the first question in this case study, click the Next button. Use the buttons in the left pane to explore the content of the case study before you answer the questions. Clicking these buttons displays information such as business requirements, existing environment, and problem statements. If the case study has an All Information tab, note that the information displayed is identical to the information displayed on the subsequent tabs. When you are ready to answer a question, click the Question button to return to the question.\u003Cbr\u003EOverview. Company Overview\u003Cbr\u003EContoso, Ltd. is an online retail company that wants to modernize its analytics platform by moving to Fabric.\u003Cbr\u003EThe company plans to begin using Fabric for marketing analytics.\u003Cbr\u003EOverview. IT Structure\u003Cbr\u003EThe company\u0027s IT department has a team of data analysts and a team of data engineers that use analytics systems.\u003Cbr\u003EThe data engineers perform the ingestion, transformation, and loading of data. They prefer to use Python or SQL to transform the data.\u003Cbr\u003EThe data analysts query data and create semantic models and reports. They are qualified to write queries in Power Query and T-SQL.\u003Cbr\u003EExisting Environment. Fabric\u003Cbr\u003EContoso has an F64 capacity named Cap1. All Fabric users are allowed to create items.\u003Cbr\u003EContoso has two workspaces named WorkspaceA and WorkspaceB that currently use Pro license mode.\u003Cbr\u003EExisting Environment. Source Systems\u003Cbr\u003EContoso has a point of sale (POS) system named POS1 that uses an instance of SQL Server on Azure Virtual Machines in the same Microsoft Entra tenant as Fabric. The host virtual machine is on a private virtual network that has public access blocked. POS1 contains all the sales transactions that were processed on the company\u0027s website.\u003Cbr\u003EThe company has a software as a service (SaaS) online marketing app named MAR1. MAR1 has seven entities. The entities contain data that relates to email open rates and interaction rates, as well as website interactions. The data can be exported from MAR1 by calling REST APIs. Each entity has a different endpoint.\u003Cbr\u003EContoso has been using MAR1 for one year. Data from prior years is stored in Parquet files in an Amazon Simple Storage Service (Amazon S3) bucket. There are 12 files that range in size from 300 MB to 900 MB and relate to email interactions.\u003Cbr\u003EExisting Environment. Product Data\u003Cbr\u003EPOS1 contains a product list and related data. The data comes from the following three tables:\u003Cbr\u003EProducts\u003Cbr\u003EProductCategories\u003Cbr\u003EProductSubcategories\u003Cbr\u003EIn the data, products are related to product subcategories, and subcategories are related to product categories.\u003Cbr\u003EExisting Environment. Azure\u003Cbr\u003EContoso has a Microsoft Entra tenant that has the following mail-enabled security groups:\u003Cbr\u003EDataAnalysts: Contains the data analysts\u003Cbr\u003EDataEngineers: Contains the data engineers\u003Cbr\u003EContoso has an Azure subscription.\u003Cbr\u003EThe company has an existing Azure DevOps organization and creates a new project for repositories that relate to Fabric.\u003Cbr\u003EExisting Environment. User Problems\u003Cbr\u003EThe VP of marketing at Contoso requires analysis on the effectiveness of different types of email content. It typically takes a week to manually compile and analyze the data. Contoso wants to reduce the time to less than one day by using Fabric.\u003Cbr\u003EThe data engineering team has successfully exported data from MAR1. The team experiences transient connectivity errors, which causes the data exports to fail.\u003Cbr\u003ERequirements. Planned Changes\u003Cbr\u003EContoso plans to create the following two lakehouses:\u003Cbr\u003ELakehouse1: Will store both raw and cleansed data from the sources\u003Cbr\u003ELakehouse2: Will serve data in a dimensional model to users for analytical queries Additional items will be added to facilitate data ingestion and transformation.\u003Cbr\u003EContoso plans to use Azure Repos for source control in Fabric.\u003Cbr\u003ERequirements. Technical Requirements\u003Cbr\u003EThe new lakehouses must follow a medallion architecture by using the following three layers: bronze, silver, and gold. There will be extensive data cleansing required to populate the MAR1 data in the silver layer, including deduplication, the handling of missing values, and the standardizing of capitalization.\u003Cbr\u003EEach layer must be fully populated before moving on to the next layer. If any step in populating the lakehouses fails, an email must be sent to the data engineers.\u003Cbr\u003EData imports must run simultaneously, when possible.\u003Cbr\u003EThe use of email data from the Amazon S3 bucket must meet the following requirements:\u003Cbr\u003EMinimize egress costs associated with cross-cloud data access.\u003Cbr\u003EPrevent saving a copy of the raw data in the lakehouses.\u003Cbr\u003EItems that relate to data ingestion must meet the following requirements:\u003Cbr\u003EThe items must be source controlled alongside other workspace items.\u003Cbr\u003EIngested data must land in the bronze layer of Lakehouse1 in the Delta format.\u003Cbr\u003ENo changes other than changes to the file formats must be implemented before the data lands in the bronze layer.\u003Cbr\u003EDevelopment effort must be minimized and a built-in connection must be used to import the source data.\u003Cbr\u003EIn the event of a connectivity error, the ingestion processes must attempt the connection again.\u003Cbr\u003ELakehouses, data pipelines, and notebooks must be stored in WorkspaceA. Semantic models, reports, and dataflows must be stored in WorkspaceB.\u003Cbr\u003EOnce a week, old files that are no longer referenced by a Delta table log must be removed.\u003Cbr\u003ERequirements. Data Transformation\u003Cbr\u003EIn the POS1 product data, ProductID values are unique. The product dimension in the gold layer must include only active products from product list. Active products are identified by an IsActive value of 1.\u003Cbr\u003ESome product categories and subcategories are NOT assigned to any product. They are NOT analytically relevant and must be omitted from the product dimension in the gold layer.\u003Cbr\u003ERequirements. Data Security\u003Cbr\u003ESecurity in Fabric must meet the following requirements:\u003Cbr\u003EThe data engineers must have read and write access to all the lakehouses, including the underlying files.\u003Cbr\u003EThe data analysts must only have read access to the Delta tables in the gold layer.\u003Cbr\u003EThe data analysts must NOT have access to the data in the bronze and silver layers.\u003Cbr\u003EThe data engineers must be able to commit changes to source control in WorkspaceA.",
    "QuestionImages": [
      "images/0194acb8fcea4f439176789ee0226ab6_question_1.jpg"
    ],
    "AnswerImages": [
      "images/0194acb8fcea4f439176789ee0226ab6_answer_1.jpg",
      "images/0194acb8fcea4f439176789ee0226ab6_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 47 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-47-discussion-p1145567.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 47,
    "QuestionText": "You need to ensure that the authors can see only their respective sales data.\u003Cbr\u003EHow should you complete the statement? To answer, drag the appropriate values the correct targets. Each value may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content NOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/aceded0b4b02499780d4263cd02db5c4_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/aceded0b4b02499780d4263cd02db5c4_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/aceded0b4b02499780d4263cd02db5c4_question_1.jpg"
    ],
    "AnswerImages": [
      "images/aceded0b4b02499780d4263cd02db5c4_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 49 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-49-discussion-p1298053.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 49,
    "QuestionText": "You have a Fabric workspace named Workspace1 that is connected to a GitHub repository named repo1.\u003Cbr\u003EWorkspace1 contains the items shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/54cc845de0fc4ab89a974e0e8e3ca064_question_1.jpg\u0022\u003E\u003Cbr\u003EYou modify Semantic model 1, Semanticmodel2, and Report2.\u003Cbr\u003EYou need to commit the changes to repo1.\u003Cbr\u003EWhat is the minimum number of commits you should perform?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E 3",
      "\u003Cstrong\u003EB.\u003C/strong\u003E A",
      "\u003Cstrong\u003EC.\u003C/strong\u003E 2",
      "\u003Cstrong\u003ED.\u003C/strong\u003E 1"
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "",
    "QuestionImages": [
      "images/54cc845de0fc4ab89a974e0e8e3ca064_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 50 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-50-discussion-p1199892.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 50,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou have a Fabric workspace that contains a warehouse named DW1. DW1 contains the following tables and columns.\u003Cbr\u003E\u003Cimg src=\u0022images/416fecefbebe405594b48d9040277c92_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to create an output that presents the summarized values of all the order quantities by year and product. The results must include a summary of the order quantities at the year level for all the products.\u003Cbr\u003EHow should you complete the code? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/416fecefbebe405594b48d9040277c92_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/416fecefbebe405594b48d9040277c92_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/416fecefbebe405594b48d9040277c92_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/416fecefbebe405594b48d9040277c92_question_1.jpg",
      "images/416fecefbebe405594b48d9040277c92_question_2.jpg"
    ],
    "AnswerImages": [
      "images/416fecefbebe405594b48d9040277c92_answer_1.jpg",
      "images/416fecefbebe405594b48d9040277c92_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 50 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-50-discussion-p1198661.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 50,
    "QuestionText": "You are implementing the following data entities in a Fabric environment:\u003Cbr\u003EEntity1: Available in a lakehouse and contains data that will be used as a core organization entity Entity2: Available in a semantic model and contains data that meets organizational standards Entity3: Available in a Microsoft Power BI report and contains data that is ready for sharing and reuse Entity4: Available in a Power BI dashboard and contains approved data for executive-level decision making Your company requires that specific governance processes be implemented for the data.\u003Cbr\u003EYou need to apply endorsement badges to the entities based on each entity\u0027s use case.\u003Cbr\u003EWhich badge should you apply to each entity? To answer, drag the appropriate badges the correct entities.\u003Cbr\u003EEach badge may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/b3016431060740969afdcf5e289fc7f0_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/b3016431060740969afdcf5e289fc7f0_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/b3016431060740969afdcf5e289fc7f0_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/b3016431060740969afdcf5e289fc7f0_question_1.jpg"
    ],
    "AnswerImages": [
      "images/b3016431060740969afdcf5e289fc7f0_answer_1.jpg",
      "images/b3016431060740969afdcf5e289fc7f0_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 51 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-51-discussion-p1166411.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 51,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou are processing streaming data from an external data provider.\u003Cbr\u003EYou have the following code segment.\u003Cbr\u003E\u003Cimg src=\u0022images/1e0e4949bd364bc68575075fcaf7ae53_question_1.jpg\u0022\u003E\u003Cbr\u003EFor each of the following statements, select Yes if the statement is true. Otherwise, select No.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/1e0e4949bd364bc68575075fcaf7ae53_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/1e0e4949bd364bc68575075fcaf7ae53_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/1e0e4949bd364bc68575075fcaf7ae53_question_1.jpg",
      "images/1e0e4949bd364bc68575075fcaf7ae53_question_2.jpg"
    ],
    "AnswerImages": [
      "images/1e0e4949bd364bc68575075fcaf7ae53_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 55 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-55-discussion-p1176007.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 55,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a Fabric eventstream that loads data into a table named Bike_Location in a KQL database. The table contains the following columns:\u003Cbr\u003EBikepointID\u003Cbr\u003EStreet\u003Cbr\u003ENeighbourhood\u003Cbr\u003ENo_Bikes\u003Cbr\u003ENo_Empty_Docks\u003Cbr\u003ETimestamp\u003Cbr\u003EYou need to apply transformation and filter logic to prepare the data for consumption. The solution must return data for a neighbourhood named Sands End when No_Bikes is at least 15. The results must be ordered by No_Bikes in ascending order.\u003Cbr\u003ESolution: You use the following code segment:\u003Cbr\u003E\u003Cimg src=\u0022images/9cee144a1c9b46758dacf5d5bf2e9814_question_1.jpg\u0022\u003E\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E no"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "This code does not meet the goal because it uses order by, which is not valid in KQL. The correct term in KQL is sort by.\u003Cbr\u003ECorrect code should look like:\u003Cbr\u003E\u003Cimg src=\u0022images/9cee144a1c9b46758dacf5d5bf2e9814_answer_1.jpg\u0022\u003E\u003Cbr\u003ETopic 1, Litware, IncCase Study\u003Cbr\u003EThis is a case study. Case studies are not timed separately. You can use as much exam time as you would like to complete each case. However, there may be additional case studies and sections on this exam. You must manage your time to ensure that you are able to complete all questions included on this exam in the time provided.\u003Cbr\u003ETo answer the questions included in a case study, you will need to reference information that is provided in the case study. Case studies might contain exhibits and other resources that provide more information about the scenario that is described in the case study. Each question is independent of the other questions in this case study.\u003Cbr\u003EAt the end of this case study, a review screen will appear. This screen allows you to review your answers and to make changes before you move to the next section of the exam. After you begin a new section, you cannot return to this section.\u003Cbr\u003ETo start the case study\u003Cbr\u003ETo display the first question in this case study, click the Next button. Use the buttons in the left pane to explore the content of the case study before you answer the questions. Clicking these buttons displays information such as business requirements, existing environment, and problem statements. If the case study has an All Information tab, note that the information displayed is identical to the information displayed on the subsequent tabs. When you are ready to answer a question, click the Question button to return to the question.\u003Cbr\u003EOverview\u003Cbr\u003ELitware, Inc. is a publishing company that has an online bookstore and several retail bookstores worldwide.\u003Cbr\u003ELitware also manages an online advertising business for the authors it represents.\u003Cbr\u003EExisting Environment. Fabric Environment\u003Cbr\u003ELitware has a Fabric workspace named Workspace1. High concurrency is enabled for Workspace1.\u003Cbr\u003EThe company has a data engineering team that uses Python for data processing.\u003Cbr\u003EExisting Environment. Data Processing\u003Cbr\u003EThe retail bookstores send sales data at the end of each business day, while the online bookstore constantly provides logs and sales data to a central enterprise resource planning (ERP) system.\u003Cbr\u003ELitware implements a medallion architecture by using the following three layers: bronze, silver, and gold. The sales data is ingested from the ERP system as Parquet files that land in the Files folder in a lakehouse.\u003Cbr\u003ENotebooks are used to transform the files in a Delta table for the bronze and silver layers. The gold layer is in a warehouse that has V-Order disabled.\u003Cbr\u003ELitware has image files of book covers in Azure Blob Storage. The files are loaded into the Files folder.\u003Cbr\u003EExisting Environment. Sales Data\u003Cbr\u003EMonth-end sales data is processed on the first calendar day of each month. Data that is older than one month never changes.\u003Cbr\u003EIn the source system, the sales data refreshes every six hours starting at midnight each day.\u003Cbr\u003EThe sales data is captured in a Dataflow Gen1 dataflow. When the dataflow runs, new and historical data is captured. The dataflow captures the following fields of the source:\u003Cbr\u003ESales Date\u003Cbr\u003EAuthor\u003Cbr\u003EPrice\u003Cbr\u003EUnits\u003Cbr\u003ESKU\u003Cbr\u003EA table named AuthorSales stores the sales data that relates to each author. The table contains a column named AuthorEmail. Authors authenticate to a guest Fabric tenant by using their email address.\u003Cbr\u003EExisting Environment. Security Groups\u003Cbr\u003ELitware has the following security groups:\u003Cbr\u003ESales\u003Cbr\u003EFabric Admins\u003Cbr\u003EStreaming Admins\u003Cbr\u003EExisting Environment. Performance Issues\u003Cbr\u003EBusiness users perform ad-hoc queries against the warehouse. The business users indicate that reports against the warehouse sometimes run for two hours and fail to load as expected. Upon further investigation, the data engineering team receives the following error message when the reports fail to load: \u0022The SQL query failed while running.\u0022 The data engineering team wants to debug the issue and find queries that cause more than one failure.\u003Cbr\u003EWhen the authors have new book releases, there is often an increase in sales activity. This increase slows the data ingestion process.\u003Cbr\u003EThe company\u0027s sales team reports that during the last month, the sales data has NOT been up-to-date when they arrive at work in the morning.\u003Cbr\u003ERequirements. Planned Changes\u003Cbr\u003ELitware recently signed a contract to receive book reviews. The provider of the reviews exposes the data in Amazon Simple Storage Service (Amazon S3) buckets.\u003Cbr\u003ELitware plans to manage Search Engine Optimization (SEO) for the authors. The SEO data will be streamed from a REST API.\u003Cbr\u003ERequirements. Version Control\u003Cbr\u003ELitware plans to implement a version control solution in Fabric that will use GitHub integration and follow the principle of least privilege.\u003Cbr\u003ERequirements. Governance Requirements\u003Cbr\u003ETo control data platform costs, the data platform must use only Fabric services and items. Additional Azure resources must NOT be provisioned.\u003Cbr\u003ERequirements. Data Requirements\u003Cbr\u003ELitware identifies the following data requirements:\u003Cbr\u003EProcess the SEO data in near-real-time (NRT).\u003Cbr\u003EMake the book reviews available in the lakehouse without making a copy of the data.\u003Cbr\u003EWhen a new book cover image arrives in the Files folder, process the image as soon as possible.",
    "QuestionImages": [
      "images/9cee144a1c9b46758dacf5d5bf2e9814_question_1.jpg"
    ],
    "AnswerImages": [
      "images/9cee144a1c9b46758dacf5d5bf2e9814_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 55 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-55-discussion-p1155901.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 55,
    "QuestionText": "You have a Fabric workspace that contains a data pipeline named Pipeline! as shown in the exhibit.\u003Cbr\u003E(Click the Exhibit tab.) What will occur the next time Pipelinel tuns?\u003Cbr\u003E\u003Cimg src=\u0022images/aa193f40dc17459ba4abd35f94f24b90_question_1.jpg\u0022\u003E",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Execute procedure1 will run first, and then Copy_kdi will run.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Both activities will run simultaneously.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Copy.kdi will run first, and then Execute procedurel will run.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Copy.kdi will run and Execute procedurel will be skipped.",
      "\u003Cstrong\u003EE.\u003C/strong\u003E Execute procedurel will run and Copy_kdi will be skipped.",
      "\u003Cstrong\u003EF.\u003C/strong\u003E Both activities will be skipped."
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "",
    "QuestionImages": [
      "images/aa193f40dc17459ba4abd35f94f24b90_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 56 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-56-discussion-p1278871.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 56,
    "QuestionText": "You have a Fabric workspace that contains a Real-Time Intelligence solution and an eventhouse.\u003Cbr\u003EUsers report that from OneLake file explorer, they cannot see the data from the eventhouse.\u003Cbr\u003EYou enable OneLake availability for the eventhouse.\u003Cbr\u003EWhat will be copied to OneLake?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E only new data added to the eventhouse",
      "\u003Cstrong\u003EB.\u003C/strong\u003E only the existing data in the eventhouse",
      "\u003Cstrong\u003EC.\u003C/strong\u003E no data",
      "\u003Cstrong\u003ED.\u003C/strong\u003E both new data and existing data in the eventhouse",
      "\u003Cstrong\u003EE.\u003C/strong\u003E only data added to new databases that are added to the eventhouse"
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 57 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-57-discussion-p1198454.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 57,
    "QuestionText": "You have a Fabric workspace named Workspace1.\u003Cbr\u003EYou plan to configure Git integration for Workspace1 by using an Azure DevOps Git repository. An Azure DevOps admin creates the required artifacts to support the integration of Workspace1 Which details do you require to perform the integration?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E the project, Git repository, branch, and Git folder",
      "\u003Cstrong\u003EB.\u003C/strong\u003E the organization, project. Git repository, and branch",
      "\u003Cstrong\u003EC.\u003C/strong\u003E the Git repository URL and the Git folder",
      "\u003Cstrong\u003ED.\u003C/strong\u003E the personal access token (PAT) for Git authentication and the Git repository URL"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 57 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-57-discussion-p1130790.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 57,
    "QuestionText": "You have two Fabric workspaces named Workspace1 and Workspace2.\u003Cbr\u003EYou have a Fabric deployment pipeline named deployPipeline1 that deploys items from Workspace1 to Workspace2. DeployPipeline1 contains all the items in Workspace1.\u003Cbr\u003EYou recently modified the items in Workspaces1.\u003Cbr\u003EThe workspaces currently contain the items shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/4a24ff64655d42e591c1e7fe5a1b3cc1_question_1.jpg\u0022\u003E\u003Cbr\u003EItems in Workspace1 that have the same name as items in Workspace2 are currently paired.\u003Cbr\u003EYou need to ensure that the items in Workspace1 overwrite the corresponding items in Workspace2. The solution must minimize effort.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Delete all the items in Workspace2, and then run deployPipeline1.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Rename each item in Workspace2 to have the same name as the items in Workspace1.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Back up the items in Workspace2, and then run deployPipeline1.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Run deployPipeline1 without modifying the items in Workspace2."
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "When running a deployment pipeline in Fabric, if the items in Workspace1 are paired with the corresponding items in Workspace2 (based on the same name), the deployment pipeline will automatically overwrite the existing items in Workspace2 with the modified items from Workspace1. There\u0027s no need to delete, rename, or back up items manually unless you need to keep versions. By simply running deployPipeline1, the pipeline will handle overwriting the existing items in Workspace2 based on the pairing, ensuring the latest version of the items is deployed with minimal effort.",
    "QuestionImages": [
      "images/4a24ff64655d42e591c1e7fe5a1b3cc1_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 58 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-58-discussion-p1285122.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 58,
    "QuestionText": "You have a Microsoft Power Apps app named App1 that has data stored in Microsoft Dataverse. You need to access the App1 data by using Fabric. What should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Dataflow Gen2",
      "\u003Cstrong\u003EB.\u003C/strong\u003E mirroring",
      "\u003Cstrong\u003EC.\u003C/strong\u003E a shortcut",
      "\u003Cstrong\u003ED.\u003C/strong\u003E a data pipeline"
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 59 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-59-discussion-p1318220.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 59,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a KQL database that contains two tables named Stream and Reference. Stream contains streaming data in the following format.\u003Cbr\u003E\u003Cimg src=\u0022images/9c42d129a3774dcf8017cc75d9fa0008_question_1.jpg\u0022\u003E\u003Cbr\u003EReference contains reference data in the following format.\u003Cbr\u003E\u003Cimg src=\u0022images/9c42d129a3774dcf8017cc75d9fa0008_question_2.jpg\u0022\u003E\u003Cbr\u003EBoth tables contain millions of rows.\u003Cbr\u003EYou have the following KQL queryset.\u003Cbr\u003E\u003Cimg src=\u0022images/9c42d129a3774dcf8017cc75d9fa0008_question_3.jpg\u0022\u003E\u003Cbr\u003EYou need to reduce how long it takes to run the KQL queryset.\u003Cbr\u003ESolution: You add the make_list() function to the output columns.\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E No"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "Adding an aggregation like make_list() would require additional processing and memory, which could make the query slower.",
    "QuestionImages": [
      "images/9c42d129a3774dcf8017cc75d9fa0008_question_1.jpg",
      "images/9c42d129a3774dcf8017cc75d9fa0008_question_2.jpg",
      "images/9c42d129a3774dcf8017cc75d9fa0008_question_3.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 62 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-62-discussion-p1158133.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 62,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou have a Fabric workspace that contains an eventstream named EventStream1.\u003Cbr\u003EYou discover that an EventStream1 transformation fails.\u003Cbr\u003EYou need to find the following error information:\u003Cbr\u003EThe error details, including the occurrence time\u003Cbr\u003EThe total number of errors\u003Cbr\u003EWhat should you use? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/3ee28805f0804bd8aa3eec4704fc7f38_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/3ee28805f0804bd8aa3eec4704fc7f38_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/3ee28805f0804bd8aa3eec4704fc7f38_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/3ee28805f0804bd8aa3eec4704fc7f38_question_1.jpg"
    ],
    "AnswerImages": [
      "images/3ee28805f0804bd8aa3eec4704fc7f38_answer_1.jpg",
      "images/3ee28805f0804bd8aa3eec4704fc7f38_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 64 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-64-discussion-p1198122.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 64,
    "QuestionText": "You have a Fabric workspace that contains a semantic model named Modell. You need to monitor the refresh history of Model 1 and visualize the refresh history in a chart. What should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E the refresh history from the settings of Model1.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E a Dataflow Gen2 dataflow",
      "\u003Cstrong\u003EC.\u003C/strong\u003E a notebook",
      "\u003Cstrong\u003ED.\u003C/strong\u003E a data pipeline"
    ],
    "SuggestedAnswer": "C",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 64 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-64-discussion-p1190688.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 64,
    "QuestionText": "You have a Fabric F32 capacity that contains a workspace. The workspace contains a warehouse named DW1 that is modelled by using MD5 hash surrogate keys.\u003Cbr\u003EDW1 contains a single fact table that has grown from 200 million rows to 500 million rows during the past year.\u003Cbr\u003EYou have Microsoft Power BI reports that are based on Direct Lake. The reports show year-over-year values.\u003Cbr\u003EUsers report that the performance of some of the reports has degraded over time and some visuals show errors.\u003Cbr\u003EYou need to resolve the performance issues. The solution must meet the following requirements:\u003Cbr\u003EProvide the best query performance.\u003Cbr\u003EMinimize operational costs.\u003Cbr\u003EWhich should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Create views.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Increase the capacity.C Enable V-Order",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Modify the surrogate keys to use a different data type.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Change the MD5 hash to SHA256."
    ],
    "SuggestedAnswer": "C",
    "ExplanationHtml": "In this case, the key issue causing performance degradation likely stems from the use of MD5 hash surrogate keys. MD5 hashes are 128-bit values, which can be inefficient for large datasets like the 500 million rows in your fact table. Using a more efficient data type for surrogate keys (such as integer or bigint) would reduce the storage and processing overhead, leading to better query performance. This approach will improve performance while minimizing operational costs because it reduces the complexity of querying and indexing, as smaller data types are generally faster and more efficient to process.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 64 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-64-discussion-p1172061.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 64,
    "QuestionText": "You have a Google Cloud Storage (GCS) container named storage1 that contains the files shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/e8ae1950d484405cab8be70fd2a946d9_question_1.jpg\u0022\u003E\u003Cbr\u003EYou have a Fabric workspace named Workspace1 that has the cache for shortcuts enabled. Workspace1 contains a lakehouse named Lakehouse1. Lakehouse1 has the shortcuts shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/e8ae1950d484405cab8be70fd2a946d9_question_2.jpg\u0022\u003E\u003Cbr\u003EYou need to read data from all the shortcuts.\u003Cbr\u003EWhich shortcuts will retrieve data from the cache?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Stores only",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Products only",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Stores and Products only",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Products, Stores, and Trips",
      "\u003Cstrong\u003EE.\u003C/strong\u003E Trips only",
      "\u003Cstrong\u003EF.\u003C/strong\u003E Products and Trips only"
    ],
    "SuggestedAnswer": "C",
    "ExplanationHtml": "When reading data from shortcuts in Fabric (in this case, from a lakehouse like Lakehouse1), the cache for shortcuts helps by storing the data locally for quick access. The last accessed timestamp and the cache expiration rules determine whether data is fetched from the cache or from the source (Google Cloud Storage, in this case).\u003Cbr\u003EProducts: The ProductFile.parquet was last accessed 12 hours ago. Since the cache has data available for up to\u003Cbr\u003E12 hours, it is likely that this data will be retrieved from the cache, as it hasn\u0027t been too long since it was last accessed.\u003Cbr\u003EStores: The StoreFile.json was last accessed 4 hours ago, which is within the cache retention period.\u003Cbr\u003ETherefore, this data will also be retrieved from the cache.\u003Cbr\u003ETrips: The TripsFile.csv was last accessed 48 hours ago. Given that it\u0027s outside the typical caching window (assuming the cache has a maximum retention period of around 24 hours), it would not be retrieved from the cache. Instead, it will likely require a fresh read from the source.",
    "QuestionImages": [
      "images/e8ae1950d484405cab8be70fd2a946d9_question_1.jpg",
      "images/e8ae1950d484405cab8be70fd2a946d9_question_2.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 66 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-66-discussion-p1170216.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 66,
    "QuestionText": "You have a Fabric workspace that contains a warehouse named DW1. DW1 is loaded by using a notebook named Notebook1.\u003Cbr\u003EYou need to identify which version of Delta was used when Notebook1 was executed.\u003Cbr\u003EWhat should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Real-Time hub",
      "\u003Cstrong\u003EB.\u003C/strong\u003E OneLake data hub",
      "\u003Cstrong\u003EC.\u003C/strong\u003E the Admin monitoring workspace",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Fabric Monitor",
      "\u003Cstrong\u003EE.\u003C/strong\u003E the Microsoft Fabric Capacity Metrics app"
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "To identify the version of Delta used when Notebook1 was executed, you should use the Admin monitoring workspace. The Admin monitoring workspace allows you to track and monitor detailed information about the execution of notebooks and jobs, including the underlying versions of Delta or other technologies used. It provides insights into execution details, including versions and configurations used during job runs, making it the most appropriate choice for identifying the Delta version used during the execution of Notebook1.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 66 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-66-discussion-p1131168.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 66,
    "QuestionText": "You have a Fabric workspace that contains an eventstream named Eventstream1. Eventstream1 processes data from a thermal sensor by using event stream processing, and then stores the data in a lakehouse.\u003Cbr\u003EYou need to modify Eventstream1 to include the standard deviation of the temperature.\u003Cbr\u003EWhich transform operator should you include in the Eventstream1 logic?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Expand",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Group by",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Union",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Aggregate"
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "To compute the standard deviation of the temperature from the thermal sensor data, you would use the Aggregate transform operator in Eventstream1. The Aggregate operator allows you to apply functions like sum, average, count, and statistical functions like standard deviation across a group of rows or events. This operator is ideal for operations that require summarizing or computing statistics over a dataset, such as calculating the standard deviation.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 67 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-67-discussion-p1323135.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 67,
    "QuestionText": "You have a Fabric workspace that contains an eventhouse and a KQL database named Database1. Database1 has the following:\u003Cbr\u003EA table named Table1\u003Cbr\u003EA table named Table2\u003Cbr\u003EAn update policy named Policy1\u003Cbr\u003EPolicy1 sends data from Table1 to Table2.\u003Cbr\u003EThe following is a sample of the data in Table2.\u003Cbr\u003E\u003Cimg src=\u0022images/73ef2b63fea24534af213bddeb885f44_question_1.jpg\u0022\u003E\u003Cbr\u003ERecently, the following actions were performed on Table1:\u003Cbr\u003EAn additional element named temperature was added to the StreamData column.\u003Cbr\u003EThe data type of the Timestamp column was changed to date.\u003Cbr\u003EThe data type of the DeviceId column was changed to string.\u003Cbr\u003EYou plan to load additional records to Table2.\u003Cbr\u003EWhich two records will load from Table1 to Table2? Each correct answer presents a complete solution.\u003Cbr\u003ENOTE: Each correct selection is worth one point.",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E \u003Cimg src=\u0022images/73ef2b63fea24534af213bddeb885f44_option_1.jpg\u0022\u003E",
      "\u003Cstrong\u003EB.\u003C/strong\u003E \u003Cimg src=\u0022images/73ef2b63fea24534af213bddeb885f44_option_2.jpg\u0022\u003E",
      "\u003Cstrong\u003EC.\u003C/strong\u003E \u003Cimg src=\u0022images/73ef2b63fea24534af213bddeb885f44_option_3.jpg\u0022\u003E",
      "\u003Cstrong\u003ED.\u003C/strong\u003E \u003Cimg src=\u0022images/73ef2b63fea24534af213bddeb885f44_option_4.jpg\u0022\u003E"
    ],
    "SuggestedAnswer": "B,D",
    "ExplanationHtml": "Changes to Table1 Structure:\u003Cbr\u003EStreamData column: An additional temperature element was added.\u003Cbr\u003ETimestamp column: Data type changed from datetime to date.\u003Cbr\u003EDeviceId column: Data type changed from guid to string.\u003Cbr\u003EImpact of Changes:\u003Cbr\u003EOnly records that comply with Table2\u0027s structure will load.\u003Cbr\u003ERecords that deviate from Table2\u0027s column data types or structure will be rejected.\u003Cbr\u003ERecord B:\u003Cbr\u003ETimestamp: Matches Table2 (datetime format).\u003Cbr\u003EDeviceId: Matches Table2 (guid format).\u003Cbr\u003EStreamData: Contains only the index and eventid, which matches Table2.\u003Cbr\u003EAccepted because it fully matches Table2\u0027s structure and data types.\u003Cbr\u003ERecord D:\u003Cbr\u003ETimestamp: Matches Table2 (datetime format).\u003Cbr\u003EDeviceId: Matches Table2 (guid format).\u003Cbr\u003EStreamData: Matches Table2\u0027s structure.\u003Cbr\u003EAccepted because it fully matches Table2\u0027s structure and data types.",
    "QuestionImages": [
      "images/73ef2b63fea24534af213bddeb885f44_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": [
      "images/73ef2b63fea24534af213bddeb885f44_option_1.jpg",
      "images/73ef2b63fea24534af213bddeb885f44_option_2.jpg",
      "images/73ef2b63fea24534af213bddeb885f44_option_3.jpg",
      "images/73ef2b63fea24534af213bddeb885f44_option_4.jpg"
    ]
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 67 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-67-discussion-p1279244.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 67,
    "QuestionText": "You have a Fabric workspace that contains a lakehouse named Lakehouse1.\u003Cbr\u003EIn an external data source, you have data files that are 500 GB each. A new file is added every day.\u003Cbr\u003EYou need to ingest the data into Lakehouse1 without applying any transformations. The solution must meet the following requirements Trigger the process when a new file is added.\u003Cbr\u003EProvide the highest throughput.\u003Cbr\u003EWhich type of item should you use to ingest the data?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Dataflow Gen2",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Event stream",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Streaming dataset",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Data pipeline"
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 68 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-68-discussion-p1136154.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 68,
    "QuestionText": "You have a Fabric workspace that contains a lakehouse and a notebook named Notebook1. Notebook1 reads data into a DataFrame from a table named Table1 and applies transformation logic. The data from the DataFrame is then written to a new Delta table named Table2 by using a merge operation.\u003Cbr\u003EYou need to consolidate the underlying Parquet files in Table1.\u003Cbr\u003EWhich command should you run?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E OPTIMIZE",
      "\u003Cstrong\u003EB.\u003C/strong\u003E CACHE",
      "\u003Cstrong\u003EC.\u003C/strong\u003E VACUUM",
      "\u003Cstrong\u003ED.\u003C/strong\u003E BROADCAST"
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "To consolidate the underlying Parquet files in Table1 and improve query performance by optimizing the data layout, you should use the OPTIMIZE command in Delta Lake. The OPTIMIZE command coalesces smaller files into larger ones and reorganizes the data for more efficient reads. This is particularly useful when working with large datasets in Delta tables, as it helps reduce the number of files and improves performance for subsequent queries or operations like MERGE.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 69 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-69-discussion-p1322144.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 69,
    "QuestionText": "You plan to process the following three datasets by using Fabric:\u003Cbr\u003E* Dataset1: This dataset will be added to Fabric and will have a unique primary key between the source and the destination. The unique primary key will be an integer and will start from 1 and have an increment of 1.\u003Cbr\u003E* Dataset2: This dataset contains semi-structured data that uses bulk data transfer. The dataset must be handled in one process between the source and the destination. The data transformation process will include the use of custom visuals to understand and work with the dataset in development mode.\u003Cbr\u003E* Dataset3. This dataset is in a takehouse. The data will be bulk loaded. The data transformation process will include row-based windowing functions during the loading process.\u003Cbr\u003EYou need to identify which type of item to use for the datasets. The solution must minimize development effort and use built-in functionality, when possible. What should you identify for each dataset? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/2c9d5bdda01645328b1509be1cdfc797_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/2c9d5bdda01645328b1509be1cdfc797_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/2c9d5bdda01645328b1509be1cdfc797_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/2c9d5bdda01645328b1509be1cdfc797_question_1.jpg"
    ],
    "AnswerImages": [
      "images/2c9d5bdda01645328b1509be1cdfc797_answer_1.jpg",
      "images/2c9d5bdda01645328b1509be1cdfc797_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 70 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-70-discussion-p1166852.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 70,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou have a Fabric workspace that contains an eventstream named EventStream1.\u003Cbr\u003EYou discover that an EventStream1 transformation fails.\u003Cbr\u003EYou need to find the following error information:\u003Cbr\u003EThe error details, including the occurrence time\u003Cbr\u003EThe total number of errors\u003Cbr\u003EWhat should you use? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/13ac8b44d3ed40f5adcdc13f6d611173_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/13ac8b44d3ed40f5adcdc13f6d611173_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/13ac8b44d3ed40f5adcdc13f6d611173_question_1.jpg"
    ],
    "AnswerImages": [
      "images/13ac8b44d3ed40f5adcdc13f6d611173_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 72 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-72-discussion-p1152164.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 72,
    "QuestionText": "You have a Fabric workspace that contains a warehouse named Warehouse1.\u003Cbr\u003EYou have an on-premises Microsoft SQL Server database named Database1 that is accessed by using an on-premises data gateway.\u003Cbr\u003EYou need to copy data from Database1 to Warehouse1.\u003Cbr\u003EWhich item should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E a Dataflow Gen1 dataflow",
      "\u003Cstrong\u003EB.\u003C/strong\u003E a data pipeline",
      "\u003Cstrong\u003EC.\u003C/strong\u003E a KQL queryset",
      "\u003Cstrong\u003ED.\u003C/strong\u003E a notebook"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "To copy data from an on-premises Microsoft SQL Server database (Database1) to a warehouse (Warehouse1) in Microsoft Fabric, the best option is to use a data pipeline. A data pipeline in Fabric allows for the orchestration of data movement, from source to destination, using connectors, transformations, and scheduled workflows. Since the data is being transferred from an on-premises database and requires the use of a data gateway, a data pipeline provides the appropriate framework to facilitate this data movement efficiently and reliably.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 72 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-72-discussion-p1135033.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 72,
    "QuestionText": "Your company has a team of developers. The team creates Python libraries of reusable code that is used to transform data.\u003Cbr\u003EYou create a Fabric workspace name Workspace1 that will be used to develop extract, transform, and load (ETL) solutions by using notebooks.\u003Cbr\u003EYou need to ensure that the libraries are available by default to new notebooks in Workspace1.\u003Cbr\u003EWhich three actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.\u003Cbr\u003E\u003Cimg src=\u0022images/7bf8b56f22e146978ce659857f433d2b_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/7bf8b56f22e146978ce659857f433d2b_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/7bf8b56f22e146978ce659857f433d2b_question_1.jpg"
    ],
    "AnswerImages": [
      "images/7bf8b56f22e146978ce659857f433d2b_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 73 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-73-discussion-p1298733.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 73,
    "QuestionText": "You have a Fabric lakehouse that contains the resources shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/f420ce69d495451d93c9e5cdcbde0684_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to use a notebook to query for customers in the United States and load the filtered data into USCustomers. The solution must minimize the number of scripts used.\u003Cbr\u003EWhich statement should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E customers.write.format( \u0022 parquet \u0022 ).mode( \u0022 append \u0022 ).save( \u0022 Tables/USCustomers \u0022 )",
      "\u003Cstrong\u003EB.\u003C/strong\u003E customers.write.format( \u0022 delta \u0022 ).mode( \u0022 overwrite \u0022 ).saveAsTable( \u0022 USCustomers \u0022 )",
      "\u003Cstrong\u003EC.\u003C/strong\u003E customers.write.format( \u0022 delta \u0022 ).mode( \u0022 overwrite \u0022 ).save( \u0022 Tables/USCustomers \u0022 )",
      "\u003Cstrong\u003ED.\u003C/strong\u003E customers.write.format( \u0022 parquet \u0022 ).mode( \u0022 append \u0022 ).saveAsTable( \u0022 USCustomers \u0022 )"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "",
    "QuestionImages": [
      "images/f420ce69d495451d93c9e5cdcbde0684_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 73 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-73-discussion-p1278377.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 73,
    "QuestionText": "Your company has a sales department that uses two Fabric workspaces named Workspace1 and Workspace2.\u003Cbr\u003EThe company decides to implement a domain strategy to organize the workspaces.\u003Cbr\u003EYou need to ensure that a user can perform the following tasks:\u003Cbr\u003ECreate a new domain for the sales department.\u003Cbr\u003ECreate two subdomains: one for the east region and one for the west region.\u003Cbr\u003EAssign Workspace1 to the east region subdomain.\u003Cbr\u003EAssign Workspace2 to the west region subdomain.\u003Cbr\u003EThe solution must follow the principle of least privilege.\u003Cbr\u003EWhich role should you assign to the user?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E domain contributor",
      "\u003Cstrong\u003EB.\u003C/strong\u003E domain admin",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Fabric admin",
      "\u003Cstrong\u003ED.\u003C/strong\u003E workspace Admin"
    ],
    "SuggestedAnswer": "C",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 73 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-73-discussion-p1204775.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 73,
    "QuestionText": "You have a Fabric warehouse named DW1 that contains four staging tables named ProductCategory, ProductSubcategory, Product, and SalesOrder. ProductCategory, ProductSubcategory, and Product are used often in analytical queries.\u003Cbr\u003EYou need to implement a star schema for DW1. The solution must minimize development effort.\u003Cbr\u003EWhich design approach should you use? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/b86963e68f674f95bcb9756d08ddc86f_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/b86963e68f674f95bcb9756d08ddc86f_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/b86963e68f674f95bcb9756d08ddc86f_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/b86963e68f674f95bcb9756d08ddc86f_question_1.jpg"
    ],
    "AnswerImages": [
      "images/b86963e68f674f95bcb9756d08ddc86f_answer_1.jpg",
      "images/b86963e68f674f95bcb9756d08ddc86f_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 74 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-74-discussion-p1182273.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 74,
    "QuestionText": "You plan to process the following three datasets by using Fabric:\u003Cbr\u003E* Dataset1: This dataset will be added to Fabric and will have a unique primary key between the source and the destination. The unique primary key will be an integer and will start from 1 and have an increment of 1.\u003Cbr\u003E* Dataset2: This dataset contains semi-structured data that uses bulk data transfer. The dataset must be handled in one process between the source and the destination. The data transformation process will include the use of custom visuals to understand and work with the dataset in development mode.\u003Cbr\u003E* Dataset3. This dataset is in a takehouse. The data will be bulk loaded. The data transformation process will include row-based windowing functions during the loading process.\u003Cbr\u003EYou need to identify which type of item to use for the datasets. The solution must minimize development effort and use built-in functionality, when possible. What should you identify for each dataset? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/2f6e861ef6094fd3936c671e7710fc0e_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/2f6e861ef6094fd3936c671e7710fc0e_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/2f6e861ef6094fd3936c671e7710fc0e_question_1.jpg"
    ],
    "AnswerImages": [
      "images/2f6e861ef6094fd3936c671e7710fc0e_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 75 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-75-discussion-p1320357.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 75,
    "QuestionText": "You have two Fabric workspaces named Workspace1 and Workspace2.\u003Cbr\u003EYou have a Fabric deployment pipeline named deployPipeline1 that deploys items from Workspace1 to Workspace2. DeployPipeline1 contains all the items in Workspace1.\u003Cbr\u003EYou recently modified the items in Workspaces1.\u003Cbr\u003EThe workspaces currently contain the items shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/05f82db6125c4b99a197dff4cb6c5abb_question_1.jpg\u0022\u003E\u003Cbr\u003EItems in Workspace1 that have the same name as items in Workspace2 are currently paired.\u003Cbr\u003EYou need to ensure that the items in Workspace1 overwrite the corresponding items in Workspace2. The solution must minimize effort.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Delete all the items in Workspace2, and then run deployPipeline1.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Rename each item in Workspace2 to have the same name as the items in Workspace1.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Back up the items in Workspace2, and then run deployPipeline1.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Run deployPipeline1 without modifying the items in Workspace2."
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "When running a deployment pipeline in Fabric, if the items in Workspace1 are paired with the corresponding items in Workspace2 (based on the same name), the deployment pipeline will automatically overwrite the existing items in Workspace2 with the modified items from Workspace1. There \u0027 s no need to delete, rename, or back up items manually unless you need to keep versions. By simply running deployPipeline1, the pipeline will handle overwriting the existing items in Workspace2 based on the pairing, ensuring the latest version of the items is deployed with minimal effort.",
    "QuestionImages": [
      "images/05f82db6125c4b99a197dff4cb6c5abb_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 75 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-75-discussion-p1149994.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 75,
    "QuestionText": "What should you do to optimize the query experience for the business users?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Create and update statistics.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Introduce primary keys.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Enable V-Order.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Run the VACUUM command."
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 76 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-76-discussion-p1196464.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 76,
    "QuestionText": "You have a Fabric workspace that contains a warehouse named Warehouse1.\u003Cbr\u003EYou have an on-premises Microsoft SQL Server database named Database1 that is accessed by using an on- premises data gateway.\u003Cbr\u003EYou need to copy data from Database1 to Warehouse1.\u003Cbr\u003EWhich item should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E a notebook",
      "\u003Cstrong\u003EB.\u003C/strong\u003E a data pipeline",
      "\u003Cstrong\u003EC.\u003C/strong\u003E a Dataflow Gen1 dataflow",
      "\u003Cstrong\u003ED.\u003C/strong\u003E a KQL queryset"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "To copy data from an on-premises Microsoft SQL Server database (Database1) to a warehouse (Warehouse1) in Microsoft Fabric, the best option is to use a data pipeline. A data pipeline in Fabric allows for the orchestration of data movement, from source to destination, using connectors, transformations, and scheduled workflows. Since the data is being transferred from an on-premises database and requires the use of a data gateway, a data pipeline provides the appropriate framework to facilitate this data movement efficiently and reliably.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 78 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-78-discussion-p1162738.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 78,
    "QuestionText": "You are building a data orchestration pattern by using a Fabric data pipeline named Dynamic Data Copy as shown in the exhibit. (Click the Exhibit tab.)\u003Cbr\u003E\u003Cimg src=\u0022images/e1fad6e24cfd4d90a295fdf2c9a5a450_question_1.jpg\u0022\u003E\u003Cbr\u003EDynamic Data Copy does NOT use parametrization.\u003Cbr\u003EYou need to configure the ForEach activity to receive the list of tables to be copied.\u003Cbr\u003EHow should you complete the pipeline expression? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/e1fad6e24cfd4d90a295fdf2c9a5a450_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/e1fad6e24cfd4d90a295fdf2c9a5a450_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/e1fad6e24cfd4d90a295fdf2c9a5a450_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/e1fad6e24cfd4d90a295fdf2c9a5a450_question_1.jpg",
      "images/e1fad6e24cfd4d90a295fdf2c9a5a450_question_2.jpg"
    ],
    "AnswerImages": [
      "images/e1fad6e24cfd4d90a295fdf2c9a5a450_answer_1.jpg",
      "images/e1fad6e24cfd4d90a295fdf2c9a5a450_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 80 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-80-discussion-p1317264.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 80,
    "QuestionText": "You have a Fabric workspace named Workspace1 that is connected to a GitHub repository named repo1.\u003Cbr\u003EWorkspace1 contains the items shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/91f5e6d5d61b4a409061e2aed7648058_question_1.jpg\u0022\u003E\u003Cbr\u003EYou modify Semantic model 1, Semanticmodel2, and Report2.\u003Cbr\u003EYou need to commit the changes to repo1.\u003Cbr\u003EWhat is the minimum number of commits you should perform?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E 3",
      "\u003Cstrong\u003EB.\u003C/strong\u003E A",
      "\u003Cstrong\u003EC.\u003C/strong\u003E 2",
      "\u003Cstrong\u003ED.\u003C/strong\u003E 1"
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "",
    "QuestionImages": [
      "images/91f5e6d5d61b4a409061e2aed7648058_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 80 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-80-discussion-p1195263.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 80,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a KQL database that contains two tables named Stream and Reference. Stream contains streaming data in the following format.\u003Cbr\u003E\u003Cimg src=\u0022images/eeb00593726a4477977f210f17eabc9e_question_1.jpg\u0022\u003E\u003Cbr\u003EReference contains reference data in the following format.\u003Cbr\u003E\u003Cimg src=\u0022images/eeb00593726a4477977f210f17eabc9e_question_2.jpg\u0022\u003E\u003Cbr\u003EBoth tables contain millions of rows.\u003Cbr\u003EYou have the following KQL queryset.\u003Cbr\u003E\u003Cimg src=\u0022images/eeb00593726a4477977f210f17eabc9e_question_3.jpg\u0022\u003E\u003Cbr\u003EYou need to reduce how long it takes to run the KQL queryset.\u003Cbr\u003ESolution: You change project to extend.\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E No"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "Using extend retains all columns in the table, potentially increasing the size of the output unnecessarily.\u003Cbr\u003Eproject is more efficient because it selects only the required columns.",
    "QuestionImages": [
      "images/eeb00593726a4477977f210f17eabc9e_question_1.jpg",
      "images/eeb00593726a4477977f210f17eabc9e_question_2.jpg",
      "images/eeb00593726a4477977f210f17eabc9e_question_3.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 80 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-80-discussion-p1182997.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 80,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou have a Fabric workspace named Workspace1_DEV that contains the following items:\u003Cbr\u003E10 reports\u003Cbr\u003EFour notebooks\u003Cbr\u003EThree lakehouses\u003Cbr\u003ETwo data pipelines\u003Cbr\u003ETwo Dataflow Gen1 dataflows\u003Cbr\u003EThree Dataflow Gen2 dataflows\u003Cbr\u003EFive semantic models that each has a scheduled refresh policy\u003Cbr\u003EYou create a deployment pipeline named Pipeline1 to move items from Workspace1_DEV to a new workspace named Workspace1_TEST.\u003Cbr\u003EYou deploy all the items from Workspace1_DEV to Workspace1_TEST.\u003Cbr\u003EFor each of the following statements, select Yes if the statement is true. Otherwise, select No.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/5cc67f758bb24c56aa016b78d9efe482_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/5cc67f758bb24c56aa016b78d9efe482_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/5cc67f758bb24c56aa016b78d9efe482_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/5cc67f758bb24c56aa016b78d9efe482_question_1.jpg"
    ],
    "AnswerImages": [
      "images/5cc67f758bb24c56aa016b78d9efe482_answer_1.jpg",
      "images/5cc67f758bb24c56aa016b78d9efe482_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 82 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-82-discussion-p1284700.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 82,
    "QuestionText": "You have a Fabric workspace named Workspace1.\u003Cbr\u003EYou need to implement workspace monitoring for Workspace1. The solution must meet the following requirements:\u003Cbr\u003E* Ensure that the logs and metrics of the items in Workspace1 are collected automatically.\u003Cbr\u003E* Minimize administrative effort.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E From Workspace settings, connect a Log Analytics workspace.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E From Workspace settings, add an eventhouse.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E From Workspace settings, connect an Azure Data Lake Storage Gen2 account.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E In Workspace1, create a lakehouse and an eventstream."
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 84 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-84-discussion-p1215474.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 84,
    "QuestionText": "You need to recommend a solution for handling old files. The solution must meet the technical requirements.\u003Cbr\u003EWhat should you include in the recommendation?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E a data pipeline that includes a Copy data activity",
      "\u003Cstrong\u003EB.\u003C/strong\u003E a notebook that runs the VACUUM command",
      "\u003Cstrong\u003EC.\u003C/strong\u003E a notebook that runs the OPTIMIZE command",
      "\u003Cstrong\u003ED.\u003C/strong\u003E a data pipeline that includes a Delete data activity"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "Topic 1, Contoso, LtdCase Study\u003Cbr\u003EThis is a case study. Case studies are not timed separately. You can use as much exam time as you would like to complete each case. However, there may be additional case studies and sections on this exam. You must manage your time to ensure that you are able to complete all questions included on this exam in the time provided.\u003Cbr\u003ETo answer the questions included in a case study, you will need to reference information that is provided in the case study. Case studies might contain exhibits and other resources that provide more information about the scenario that is described in the case study. Each question is independent of the other questions in this case study.\u003Cbr\u003EAt the end of this case study, a review screen will appear. This screen allows you to review your answers and to make changes before you move to the next section of the exam. After you begin a new section, you cannot return to this section.\u003Cbr\u003ETo start the case study\u003Cbr\u003ETo display the first question in this case study, click the Next button. Use the buttons in the left pane to explore the content of the case study before you answer the questions. Clicking these buttons displays information such as business requirements, existing environment, and problem statements. If the case study has an All Information tab, note that the information displayed is identical to the information displayed on the subsequent tabs. When you are ready to answer a question, click the Question button to return to the question.\u003Cbr\u003EOverview. Company Overview\u003Cbr\u003EContoso, Ltd. is an online retail company that wants to modernize its analytics platform by moving to Fabric.\u003Cbr\u003EThe company plans to begin using Fabric for marketing analytics.\u003Cbr\u003EOverview. IT Structure\u003Cbr\u003EThe company\u0027s IT department has a team of data analysts and a team of data engineers that use analytics systems.\u003Cbr\u003EThe data engineers perform the ingestion, transformation, and loading of data. They prefer to use Python or SQL to transform the data.\u003Cbr\u003EThe data analysts query data and create semantic models and reports. They are qualified to write queries in Power Query and T-SQL.\u003Cbr\u003EExisting Environment. Fabric\u003Cbr\u003EContoso has an F64 capacity named Cap1. All Fabric users are allowed to create items.\u003Cbr\u003EContoso has two workspaces named WorkspaceA and WorkspaceB that currently use Pro license mode.\u003Cbr\u003EExisting Environment. Source Systems\u003Cbr\u003EContoso has a point of sale (POS) system named POS1 that uses an instance of SQL Server on Azure Virtual Machines in the same Microsoft Entra tenant as Fabric. The host virtual machine is on a private virtual network that has public access blocked. POS1 contains all the sales transactions that were processed on the company\u0027s website.\u003Cbr\u003EThe company has a software as a service (SaaS) online marketing app named MAR1. MAR1 has seven entities. The entities contain data that relates to email open rates and interaction rates, as well as website interactions. The data can be exported from MAR1 by calling REST APIs. Each entity has a different endpoint.\u003Cbr\u003EContoso has been using MAR1 for one year. Data from prior years is stored in Parquet files in an Amazon Simple Storage Service (Amazon S3) bucket. There are 12 files that range in size from 300 MB to 900 MB and relate to email interactions.\u003Cbr\u003EExisting Environment. Product Data\u003Cbr\u003EPOS1 contains a product list and related data. The data comes from the following three tables:\u003Cbr\u003EProducts\u003Cbr\u003EProductCategories\u003Cbr\u003EProductSubcategories\u003Cbr\u003EIn the data, products are related to product subcategories, and subcategories are related to product categories.\u003Cbr\u003EExisting Environment. Azure\u003Cbr\u003EContoso has a Microsoft Entra tenant that has the following mail-enabled security groups:\u003Cbr\u003EDataAnalysts: Contains the data analysts\u003Cbr\u003EDataEngineers: Contains the data engineers\u003Cbr\u003EContoso has an Azure subscription.\u003Cbr\u003EThe company has an existing Azure DevOps organization and creates a new project for repositories that relate to Fabric.\u003Cbr\u003EExisting Environment. User Problems\u003Cbr\u003EThe VP of marketing at Contoso requires analysis on the effectiveness of different types of email content. It typically takes a week to manually compile and analyze the data. Contoso wants to reduce the time to less than one day by using Fabric.\u003Cbr\u003EThe data engineering team has successfully exported data from MAR1. The team experiences transient connectivity errors, which causes the data exports to fail.\u003Cbr\u003ERequirements. Planned Changes\u003Cbr\u003EContoso plans to create the following two lakehouses:\u003Cbr\u003ELakehouse1: Will store both raw and cleansed data from the sources\u003Cbr\u003ELakehouse2: Will serve data in a dimensional model to users for analytical queries Additional items will be added to facilitate data ingestion and transformation.\u003Cbr\u003EContoso plans to use Azure Repos for source control in Fabric.\u003Cbr\u003ERequirements. Technical Requirements\u003Cbr\u003EThe new lakehouses must follow a medallion architecture by using the following three layers: bronze, silver, and gold. There will be extensive data cleansing required to populate the MAR1 data in the silver layer, including deduplication, the handling of missing values, and the standardizing of capitalization.\u003Cbr\u003EEach layer must be fully populated before moving on to the next layer. If any step in populating the lakehouses fails, an email must be sent to the data engineers.\u003Cbr\u003EData imports must run simultaneously, when possible.\u003Cbr\u003EThe use of email data from the Amazon S3 bucket must meet the following requirements:\u003Cbr\u003EMinimize egress costs associated with cross-cloud data access.\u003Cbr\u003EPrevent saving a copy of the raw data in the lakehouses.\u003Cbr\u003EItems that relate to data ingestion must meet the following requirements:\u003Cbr\u003EThe items must be source controlled alongside other workspace items.\u003Cbr\u003EIngested data must land in the bronze layer of Lakehouse1 in the Delta format.\u003Cbr\u003ENo changes other than changes to the file formats must be implemented before the data lands in the bronze layer.\u003Cbr\u003EDevelopment effort must be minimized and a built-in connection must be used to import the source data.\u003Cbr\u003EIn the event of a connectivity error, the ingestion processes must attempt the connection again.\u003Cbr\u003ELakehouses, data pipelines, and notebooks must be stored in WorkspaceA. Semantic models, reports, and dataflows must be stored in WorkspaceB.\u003Cbr\u003EOnce a week, old files that are no longer referenced by a Delta table log must be removed.\u003Cbr\u003ERequirements. Data Transformation\u003Cbr\u003EIn the POS1 product data, ProductID values are unique. The product dimension in the gold layer must include only active products from product list. Active products are identified by an IsActive value of 1.\u003Cbr\u003ESome product categories and subcategories are NOT assigned to any product. They are NOT analytically relevant and must be omitted from the product dimension in the gold layer.\u003Cbr\u003ERequirements. Data Security\u003Cbr\u003ESecurity in Fabric must meet the following requirements:\u003Cbr\u003EThe data engineers must have read and write access to all the lakehouses, including the underlying files.\u003Cbr\u003EThe data analysts must only have read access to the Delta tables in the gold layer.\u003Cbr\u003EThe data analysts must NOT have access to the data in the bronze and silver layers.\u003Cbr\u003EThe data engineers must be able to commit changes to source control in WorkspaceA.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 84 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-84-discussion-p1177169.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 84,
    "QuestionText": "You have a Fabric workspace named Workspace1 that contains an Apache Spark job definition named Job1.\u003Cbr\u003EYou have an Azure SQL database named Source1 that has public internet access disabled.\u003Cbr\u003EYou need to ensure that Job1 can access the data in Source1.\u003Cbr\u003EWhat should you create?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E an on-premises data gateway",
      "\u003Cstrong\u003EB.\u003C/strong\u003E a managed private endpoint",
      "\u003Cstrong\u003EC.\u003C/strong\u003E an integration runtime",
      "\u003Cstrong\u003ED.\u003C/strong\u003E a data management gateway"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "To allow Job1 in Workspace1 to access an Azure SQL database (Source1) with public internet access disabled, you need to create a managed private endpoint. A managed private endpoint is a secure, private connection that enables services like Fabric (or other Azure services) to access resources such as databases, storage accounts, or other services within a virtual network (VNet) without requiring public internet access.\u003Cbr\u003EThis approach maintains the security and integrity of your data while enabling access to the Azure SQL database.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 84 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-84-discussion-p1172726.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 84,
    "QuestionText": "You need to recommend a method to populate the POS1 data to the lakehouse medallion layers.\u003Cbr\u003EWhat should you recommend for each layer? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/3526319aa78a470ca07d08f7d462c546_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/3526319aa78a470ca07d08f7d462c546_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/3526319aa78a470ca07d08f7d462c546_question_1.jpg"
    ],
    "AnswerImages": [
      "images/3526319aa78a470ca07d08f7d462c546_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 87 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-87-discussion-p1203322.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 87,
    "QuestionText": "You have a Fabric .\u003Cbr\u003EIn Warehouse1, you create a table named DimCustomer by running the following statement.\u003Cbr\u003E\u003Cimg src=\u0022images/5247bd3af8f444468848c40650ec3512_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to set the Customerkey column as a primary key of the DimCustomer table.\u003Cbr\u003EWhich three code segments should you run in sequence? To answer, move the appropriate code segments from the list of code segments to the answer area and arrange them in the correct order.\u003Cbr\u003E\u003Cimg src=\u0022images/5247bd3af8f444468848c40650ec3512_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/5247bd3af8f444468848c40650ec3512_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/5247bd3af8f444468848c40650ec3512_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/5247bd3af8f444468848c40650ec3512_question_1.jpg",
      "images/5247bd3af8f444468848c40650ec3512_question_2.jpg"
    ],
    "AnswerImages": [
      "images/5247bd3af8f444468848c40650ec3512_answer_1.jpg",
      "images/5247bd3af8f444468848c40650ec3512_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 87 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-87-discussion-p1155719.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 87,
    "QuestionText": "You have three users named User1, User2, and User3.\u003Cbr\u003EYou have the Fabric workspaces shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/e325b4bda2fa478596dedca22487867c_question_1.jpg\u0022\u003E\u003Cbr\u003EYou have a security group named Group1 that contains User1 and User3.\u003Cbr\u003EThe Fabric admin creates the domains shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/e325b4bda2fa478596dedca22487867c_question_2.jpg\u0022\u003E\u003Cbr\u003EUser1 creates a new workspace named Workspace3.\u003Cbr\u003EYou add Group1 to the default domain of Domain1.\u003Cbr\u003EFor each of the following statements, select Yes if the statement is true. Otherwise, select No.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/e325b4bda2fa478596dedca22487867c_question_3.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/e325b4bda2fa478596dedca22487867c_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/e325b4bda2fa478596dedca22487867c_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/e325b4bda2fa478596dedca22487867c_question_1.jpg",
      "images/e325b4bda2fa478596dedca22487867c_question_2.jpg",
      "images/e325b4bda2fa478596dedca22487867c_question_3.jpg"
    ],
    "AnswerImages": [
      "images/e325b4bda2fa478596dedca22487867c_answer_1.jpg",
      "images/e325b4bda2fa478596dedca22487867c_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 88 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-88-discussion-p1301770.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 88,
    "QuestionText": "You have an Azure SQL database named DB1. The data in DB1 is appended daily.\u003Cbr\u003EYou have a Fabric workspace named Workspace1 that contains a semanlk model named Model!. Modell is sourced from DB1. You need to configure Model1 to refresh only new and changed data during scheduled refreshes What should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E In Model1, manually partition large tables by using monthly partitions.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E For Model1, change storage mode to Import",
      "\u003Cstrong\u003EC.\u003C/strong\u003E For Workspace1, select Large semantic model storage format",
      "\u003Cstrong\u003ED.\u003C/strong\u003E From Power Query, define the RangeStart and RangeEnd parameters and filter table rows by using the parameters."
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 88 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-88-discussion-p1279639.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 88,
    "QuestionText": "You need to schedule the population of the medallion layers to meet the technical requirements.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Schedule a data pipeline that calls other data pipelines.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Schedule a notebook.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Schedule an Apache Spark job.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Schedule multiple data pipelines."
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "The technical requirements specify that:\u003Cbr\u003EMedallion layers must be fully populated sequentially (bronze # silver # gold). Each layer must be populated before the next.\u003Cbr\u003EIf any step fails, the process must notify the data engineers.\u003Cbr\u003EData imports should run simultaneously when possible.\u003Cbr\u003EWhy Use a Data Pipeline That Calls Other Data Pipelines?\u003Cbr\u003EA data pipeline provides a modular and reusable approach to orchestrating the sequential population of medallion layers.\u003Cbr\u003EBy calling other pipelines, each pipeline can focus on populating a specific layer (bronze, silver, or gold), simplifying development and maintenance.\u003Cbr\u003EA parent pipeline can handle:\u003Cbr\u003E- Sequential execution of child pipelines.\u003Cbr\u003E- Error handling to send email notifications upon failures.\u003Cbr\u003E- Parallel execution of tasks where possible (e.g., simultaneous imports into the bronze layer).\u003Cbr\u003ETopic 1, Contoso, LtdCase Study\u003Cbr\u003EThis is a case study. Case studies are not timed separately. You can use as much exam time as you would like to complete each case. However, there may be additional case studies and sections on this exam. You must manage your time to ensure that you are able to complete all questions included on this exam in the time provided.\u003Cbr\u003ETo answer the questions included in a case study, you will need to reference information that is provided in the case study. Case studies might contain exhibits and other resources that provide more information about the scenario that is described in the case study. Each question is independent of the other questions in this case study.\u003Cbr\u003EAt the end of this case study, a review screen will appear. This screen allows you to review your answers and to make changes before you move to the next section of the exam. After you begin a new section, you cannot return to this section.\u003Cbr\u003ETo start the case study\u003Cbr\u003ETo display the first question in this case study, click the Next button. Use the buttons in the left pane to explore the content of the case study before you answer the questions. Clicking these buttons displays information such as business requirements, existing environment, and problem statements. If the case study has an All Information tab, note that the information displayed is identical to the information displayed on the subsequent tabs. When you are ready to answer a question, click the Question button to return to the question.\u003Cbr\u003EOverview. Company Overview\u003Cbr\u003EContoso, Ltd. is an online retail company that wants to modernize its analytics platform by moving to Fabric.\u003Cbr\u003EThe company plans to begin using Fabric for marketing analytics.\u003Cbr\u003EOverview. IT Structure\u003Cbr\u003EThe company\u0027s IT department has a team of data analysts and a team of data engineers that use analytics systems.\u003Cbr\u003EThe data engineers perform the ingestion, transformation, and loading of data. They prefer to use Python or SQL to transform the data.\u003Cbr\u003EThe data analysts query data and create semantic models and reports. They are qualified to write queries in Power Query and T-SQL.\u003Cbr\u003EExisting Environment. Fabric\u003Cbr\u003EContoso has an F64 capacity named Cap1. All Fabric users are allowed to create items.\u003Cbr\u003EContoso has two workspaces named WorkspaceA and WorkspaceB that currently use Pro license mode.\u003Cbr\u003EExisting Environment. Source Systems\u003Cbr\u003EContoso has a point of sale (POS) system named POS1 that uses an instance of SQL Server on Azure Virtual Machines in the same Microsoft Entra tenant as Fabric. The host virtual machine is on a private virtual network that has public access blocked. POS1 contains all the sales transactions that were processed on the company\u0027s website.\u003Cbr\u003EThe company has a software as a service (SaaS) online marketing app named MAR1. MAR1 has seven entities. The entities contain data that relates to email open rates and interaction rates, as well as website interactions. The data can be exported from MAR1 by calling REST APIs. Each entity has a different endpoint.\u003Cbr\u003EContoso has been using MAR1 for one year. Data from prior years is stored in Parquet files in an Amazon Simple Storage Service (Amazon S3) bucket. There are 12 files that range in size from 300 MB to 900 MB and relate to email interactions.\u003Cbr\u003EExisting Environment. Product Data\u003Cbr\u003EPOS1 contains a product list and related data. The data comes from the following three tables:\u003Cbr\u003EProducts\u003Cbr\u003EProductCategories\u003Cbr\u003EProductSubcategories\u003Cbr\u003EIn the data, products are related to product subcategories, and subcategories are related to product categories.\u003Cbr\u003EExisting Environment. Azure\u003Cbr\u003EContoso has a Microsoft Entra tenant that has the following mail-enabled security groups:\u003Cbr\u003EDataAnalysts: Contains the data analysts\u003Cbr\u003EDataEngineers: Contains the data engineers\u003Cbr\u003EContoso has an Azure subscription.\u003Cbr\u003EThe company has an existing Azure DevOps organization and creates a new project for repositories that relate to Fabric.\u003Cbr\u003EExisting Environment. User Problems\u003Cbr\u003EThe VP of marketing at Contoso requires analysis on the effectiveness of different types of email content. It typically takes a week to manually compile and analyze the data. Contoso wants to reduce the time to less than one day by using Fabric.\u003Cbr\u003EThe data engineering team has successfully exported data from MAR1. The team experiences transient connectivity errors, which causes the data exports to fail.\u003Cbr\u003ERequirements. Planned Changes\u003Cbr\u003EContoso plans to create the following two lakehouses:\u003Cbr\u003ELakehouse1: Will store both raw and cleansed data from the sources\u003Cbr\u003ELakehouse2: Will serve data in a dimensional model to users for analytical queries Additional items will be added to facilitate data ingestion and transformation.\u003Cbr\u003EContoso plans to use Azure Repos for source control in Fabric.\u003Cbr\u003ERequirements. Technical Requirements\u003Cbr\u003EThe new lakehouses must follow a medallion architecture by using the following three layers: bronze, silver, and gold. There will be extensive data cleansing required to populate the MAR1 data in the silver layer, including deduplication, the handling of missing values, and the standardizing of capitalization.\u003Cbr\u003EEach layer must be fully populated before moving on to the next layer. If any step in populating the lakehouses fails, an email must be sent to the data engineers.\u003Cbr\u003EData imports must run simultaneously, when possible.\u003Cbr\u003EThe use of email data from the Amazon S3 bucket must meet the following requirements:\u003Cbr\u003EMinimize egress costs associated with cross-cloud data access.\u003Cbr\u003EPrevent saving a copy of the raw data in the lakehouses.\u003Cbr\u003EItems that relate to data ingestion must meet the following requirements:\u003Cbr\u003EThe items must be source controlled alongside other workspace items.\u003Cbr\u003EIngested data must land in the bronze layer of Lakehouse1 in the Delta format.\u003Cbr\u003ENo changes other than changes to the file formats must be implemented before the data lands in the bronze layer.\u003Cbr\u003EDevelopment effort must be minimized and a built-in connection must be used to import the source data.\u003Cbr\u003EIn the event of a connectivity error, the ingestion processes must attempt the connection again.\u003Cbr\u003ELakehouses, data pipelines, and notebooks must be stored in WorkspaceA. Semantic models, reports, and dataflows must be stored in WorkspaceB.\u003Cbr\u003EOnce a week, old files that are no longer referenced by a Delta table log must be removed.\u003Cbr\u003ERequirements. Data Transformation\u003Cbr\u003EIn the POS1 product data, ProductID values are unique. The product dimension in the gold layer must include only active products from product list. Active products are identified by an IsActive value of 1.\u003Cbr\u003ESome product categories and subcategories are NOT assigned to any product. They are NOT analytically relevant and must be omitted from the product dimension in the gold layer.\u003Cbr\u003ERequirements. Data Security\u003Cbr\u003ESecurity in Fabric must meet the following requirements:\u003Cbr\u003EThe data engineers must have read and write access to all the lakehouses, including the underlying files.\u003Cbr\u003EThe data analysts must only have read access to the Delta tables in the gold layer.\u003Cbr\u003EThe data analysts must NOT have access to the data in the bronze and silver layers.\u003Cbr\u003EThe data engineers must be able to commit changes to source control in WorkspaceA.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 88 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-88-discussion-p1208261.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 88,
    "QuestionText": "You need to create a workflow for the new book cover images.\u003Cbr\u003EWhich two components should you include in the workflow? Each correct answer presents part of the solution.\u003Cbr\u003ENOTE: Each correct selection is worth one point.",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E an activator item",
      "\u003Cstrong\u003EB.\u003C/strong\u003E a blob storage action",
      "\u003Cstrong\u003EC.\u003C/strong\u003E a streaming dataflow",
      "\u003Cstrong\u003ED.\u003C/strong\u003E a notebook that uses Apache Spark Structured Streaming",
      "\u003Cstrong\u003EE.\u003C/strong\u003E a time-based schedule",
      "\u003Cstrong\u003EF.\u003C/strong\u003E a data pipeline"
    ],
    "SuggestedAnswer": "B,C",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 88 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-88-discussion-p1190318.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 88,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a Fabric eventstream that loads data into a table named Bike_Location in a KQL database. The table contains the following columns:\u003Cbr\u003EBikepointID\u003Cbr\u003EStreet\u003Cbr\u003ENeighbourhood\u003Cbr\u003ENo_Bikes\u003Cbr\u003ENo_Empty_Docks\u003Cbr\u003ETimestamp\u003Cbr\u003EYou need to apply transformation and filter logic to prepare the data for consumption. The solution must return data for a neighbourhood named Sands End when No_Bikes is at least 15. The results must be ordered by No_Bikes in ascending order.\u003Cbr\u003ESolution: You use the following code segment:\u003Cbr\u003E\u003Cimg src=\u0022images/166642d83ee64e5db5dfe4936cf60a40_question_1.jpg\u0022\u003E\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E no"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "This code does not meet the goal because this is an SQL-like query and cannot be executed in KQL, which is required for the database.\u003Cbr\u003ECorrect code should look like:\u003Cbr\u003E\u003Cimg src=\u0022images/166642d83ee64e5db5dfe4936cf60a40_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/166642d83ee64e5db5dfe4936cf60a40_question_1.jpg"
    ],
    "AnswerImages": [
      "images/166642d83ee64e5db5dfe4936cf60a40_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 90 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-90-discussion-p1154376.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 90,
    "QuestionText": "You have a Fabric workspace that contains a lakehouse named Lakehousel. Lakehousel contains a table named Status_Target that has the following columns:\u003Cbr\u003E* Key\u003Cbr\u003E* Status\u003Cbr\u003E* LastModified\u003Cbr\u003EThe data source contains a table named Status.Source that has the same columns as Status_Target. Status.\u003Cbr\u003ESource is used to populate Status_Target. In a notebook name Notebook!, you load Status_Source to a DataFrame named sourceDF and Status_Target to a DataFrame named targetDF. You need to implement an incremental loading pattern by using Notebook-!. The solution must meet the following requirements:\u003Cbr\u003E* For all the matching records that have the same value of key, update the value of LastModified in Status_Target to the value of LastModified in Status_Source.\u003Cbr\u003E* Insert all the records that exist in Status_Source that do NOT exist in Status_Target.\u003Cbr\u003E* Set the value of Status in Status_Target to inactive for all the records that were last modified more than seven days ago and that do NOT exist in Status.Source.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/a5572ceb54aa4da39498f1aae8885b12_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/a5572ceb54aa4da39498f1aae8885b12_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/a5572ceb54aa4da39498f1aae8885b12_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/a5572ceb54aa4da39498f1aae8885b12_question_1.jpg"
    ],
    "AnswerImages": [
      "images/a5572ceb54aa4da39498f1aae8885b12_answer_1.jpg",
      "images/a5572ceb54aa4da39498f1aae8885b12_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 90 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-90-discussion-p1141016.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 90,
    "QuestionText": "You have a Fabric workspace that contains a lakehouse named Lakehousel. Lakehousel contains a table named Status_Target that has the following columns:\u003Cbr\u003E* Key\u003Cbr\u003E* Status\u003Cbr\u003E* LastModified\u003Cbr\u003EThe data source contains a table named Status.Source that has the same columns as Status_Target. Status.Source is used to populate Status_Target. In a notebook name Notebook!, you load Status_Source to a DataFrame named sourceDF and Status_Target to a DataFrame named targetDF. You need to implement an incremental loading pattern by using Notebook-!. The solution must meet the following requirements:\u003Cbr\u003E* For all the matching records that have the same value of key, update the value of LastModified in Status_Target to the value of LastModified in Status_Source.\u003Cbr\u003E* Insert all the records that exist in Status_Source that do NOT exist in Status_Target.\u003Cbr\u003E* Set the value of Status in Status_Target to inactive for all the records that were last modified more than seven days ago and that do NOT exist in Status.Source.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/1e83ef6949a046a29b20be1c91ac913c_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/1e83ef6949a046a29b20be1c91ac913c_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/1e83ef6949a046a29b20be1c91ac913c_question_1.jpg"
    ],
    "AnswerImages": [
      "images/1e83ef6949a046a29b20be1c91ac913c_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 91 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-91-discussion-p1132671.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 91,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a Fabric eventstream that loads data into a table named Bike_Location in a KQL database. The table contains the following columns:\u003Cbr\u003EBikepointID\u003Cbr\u003EStreet\u003Cbr\u003ENeighbourhood\u003Cbr\u003ENo_Bikes\u003Cbr\u003ENo_Empty_Docks\u003Cbr\u003ETimestamp\u003Cbr\u003EYou need to apply transformation and filter logic to prepare the data for consumption. The solution must return data for a neighbourhood named Sands End when No_Bikes is at least 15. The results must be ordered by No_Bikes in ascending order.\u003Cbr\u003ESolution: You use the following code segment:\u003Cbr\u003E\u003Cimg src=\u0022images/04bb213e041a48ba97ab12d3a4e5a4e3_question_1.jpg\u0022\u003E\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E no"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "This code does not meet the goal because it uses order by, which is not valid in KQL. The correct term in KQL is sort by.\u003Cbr\u003ECorrect code should look like:\u003Cbr\u003E\u003Cimg src=\u0022images/04bb213e041a48ba97ab12d3a4e5a4e3_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/04bb213e041a48ba97ab12d3a4e5a4e3_question_1.jpg"
    ],
    "AnswerImages": [
      "images/04bb213e041a48ba97ab12d3a4e5a4e3_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 92 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-92-discussion-p1157267.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 92,
    "QuestionText": "Exhibit.\u003Cbr\u003E\u003Cimg src=\u0022images/36e568586eb5470b810bae6a0aa31850_question_1.jpg\u0022\u003E\u003Cbr\u003EYou have a Fabric workspace that contains a write-intensive warehouse named DW1. DW1 stores staging tables that are used to load a dimensional model. The tables are often read once, dropped, and then recreated to process new data.\u003Cbr\u003EYou need to minimize the load time of DW1.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Disable V-Order.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Create statistics.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Enable V-O-der.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Drop statistics."
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "",
    "QuestionImages": [
      "images/36e568586eb5470b810bae6a0aa31850_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 93 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-93-discussion-p1280580.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 93,
    "QuestionText": "You have a Fabric capacity that contains a workspace named Workspace1. Workspace1 contains a lakehouse named Lakehouse1, a data pipeline, a notebook, and several Microsoft Power BI reports.\u003Cbr\u003EA user named User1 wants to use SQL to analyze the data in Lakehouse1.\u003Cbr\u003EYou need to configure access for User1. The solution must meet the following requirements:\u003Cbr\u003EProvide User1 with read access to the table data in Lakehouse1.\u003Cbr\u003EPrevent User1 from using Apache Spark to query the underlying files in Lakehouse1.\u003Cbr\u003EPrevent User1 from accessing other items in Workspace1.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Assign User1 the Viewer role for Workspace1. Share Lakehouse1 with User1 and select Read all SQL endpoint data.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Share Lakehouse1 with User1 directly and select Build reports on the default semantic model.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Assign User1 the Member role for Workspace1. Share Lakehouse1 with User1 and select Read all SQL endpoint data.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Share Lakehouse1 with User1 directly and select Read all SQL endpoint data."
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 96 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-96-discussion-p1194848.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 96,
    "QuestionText": "You have a Fabric workspace that contains a warehouse named Warehouse1.\u003Cbr\u003EWhile monitoring Warehouse1, you discover that query performance has degraded during the last 60 minutes.\u003Cbr\u003EYou need to isolate all the queries that were run during the last 60 minutes. The results must include the username of the users that submitted the queries and the query statements. What should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Query activity",
      "\u003Cstrong\u003EB.\u003C/strong\u003E views from the queryinsights schema",
      "\u003Cstrong\u003EC.\u003C/strong\u003E the sys.dm_exec_requests dynamic management view",
      "\u003Cstrong\u003ED.\u003C/strong\u003E the Microsoft Fabric Capacity Metrics app"
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 98 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-98-discussion-p1321522.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 98,
    "QuestionText": "You have a Fabric workspace named Workspace1 that uses Git integration and is connected to the main branch of an Azure Repos Git repository named Repo1.\u003Cbr\u003EMultiple developers sync from Workspace1.\u003Cbr\u003EA hotfix was introduced two commits ago in main. The most recent commit in main contains unrelated changes that are NOT approved for release.\u003Cbr\u003EYou need to deploy only the hotfix, while keeping the main branch history intact. The solution must minimize disruptions for other developers working in main.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E From Repo1, reset main to the hotfix commit.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Disconnect Workspace1 from Git integration, reconnect Workspace1 to main, and then sync.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Create a new branch from the hotfix commit, switch the Git connection of Workspace1 to the new branch, and then sync from the source control pane.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E From Workspace1, select Undo to roll back the workspace items to the previous version, and then sync Workspace1 to Repo1."
    ],
    "SuggestedAnswer": "C",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 98 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-98-discussion-p1300448.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 98,
    "QuestionText": "You have a Fabric workspace that contains a lakehouse named Lakehouse1. a Dataflow Gen2 named Dataflow1, and a pipeline named Pipeline1. Dataflow1 loads data into Lakehouse1.\u003Cbr\u003EYou need to ensure that Dataflow! always performs a full data load into Lakehouse1. The solution must minimize how long it takes to load the data.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E To Pipeline1, add an activity to invoke a SQL script.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E For Dataflow1.set Update method to Replace.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E To Dataflow1, add a data preview.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Change the pipeline templates."
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 98 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-98-discussion-p1149747.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 98,
    "QuestionText": "You have a Fabric workspace named Workspace1 that contains a warehouse named Warehouse2. A team of data analysts has Viewer role access to Workspace1. You create a table by running the following statement.\u003Cbr\u003E\u003Cimg src=\u0022images/90910006ce7747dba290e4bcddbacf2a_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to ensure that the team can view only the first two characters and the last four characters of the Creditcard attribute.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/90910006ce7747dba290e4bcddbacf2a_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/90910006ce7747dba290e4bcddbacf2a_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/90910006ce7747dba290e4bcddbacf2a_question_1.jpg",
      "images/90910006ce7747dba290e4bcddbacf2a_question_2.jpg"
    ],
    "AnswerImages": [
      "images/90910006ce7747dba290e4bcddbacf2a_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 99 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-99-discussion-p1211217.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 99,
    "QuestionText": "Your company has three newly created data engineering teams named Team1, Team2, and Team3 that plan to use Fabric. The teams have the following personas:\u003Cbr\u003E* Team1 consists of members who currently use Microsoft Power BI. The team wants to transform data by using by a low-code approach.\u003Cbr\u003E* Team2 consists of members that have a background in Python programming. The team wants to use PySpark code to transform data.\u003Cbr\u003E* Team3 consists of members who currently use Azure Data Factory. The team wants to move data between source and sink environments by using the least amount of effort.\u003Cbr\u003EYou need to recommend tools for the teams based on their current personas.\u003Cbr\u003EWhat should you recommend for each team? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/f66c845a9a654cf9838f2481a9dfdf13_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/f66c845a9a654cf9838f2481a9dfdf13_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/f66c845a9a654cf9838f2481a9dfdf13_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/f66c845a9a654cf9838f2481a9dfdf13_question_1.jpg"
    ],
    "AnswerImages": [
      "images/f66c845a9a654cf9838f2481a9dfdf13_answer_1.jpg",
      "images/f66c845a9a654cf9838f2481a9dfdf13_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 99 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-99-discussion-p1147303.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 99,
    "QuestionText": "You have an Azure Event Hubs data source that contains weather data.\u003Cbr\u003EYou ingest the data from the data source by using an eventstream named Eventstream1. Eventstream1 uses a lakehouse as the destination.\u003Cbr\u003EYou need to batch ingest only rows from the data source where the City attribute has a value of Kansas. The filter must be added before the destination. The solution must minimize development effort.\u003Cbr\u003EWhat should you use for the data processor and filtering? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/ceadaa3b3404477aa9298a4d67b1b5c1_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/ceadaa3b3404477aa9298a4d67b1b5c1_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/ceadaa3b3404477aa9298a4d67b1b5c1_question_1.jpg"
    ],
    "AnswerImages": [
      "images/ceadaa3b3404477aa9298a4d67b1b5c1_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 99 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-99-discussion-p1143384.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 99,
    "QuestionText": "Your company has three newly created data engineering teams named Team1, Team2, and Team3 that plan to use Fabric. The teams have the following personas:\u003Cbr\u003E* Team1 consists of members who currently use Microsoft Power BI. The team wants to transform data by using by a low-code approach.\u003Cbr\u003E* Team2 consists of members that have a background in Python programming. The team wants to use PySpark code to transform data.\u003Cbr\u003E* Team3 consists of members who currently use Azure Data Factory. The team wants to move data between source and sink environments by using the least amount of effort.\u003Cbr\u003EYou need to recommend tools for the teams based on their current personas.\u003Cbr\u003EWhat should you recommend for each team? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/6be04e8a52e14c84af5ddf14fb1e5375_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/6be04e8a52e14c84af5ddf14fb1e5375_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/6be04e8a52e14c84af5ddf14fb1e5375_question_1.jpg"
    ],
    "AnswerImages": [
      "images/6be04e8a52e14c84af5ddf14fb1e5375_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 99 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-99-discussion-p1137209.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 99,
    "QuestionText": "You have a Fabric warehouse named DW1. DW1 contains a table that stores sales data and is used by multiple sales representatives.\u003Cbr\u003EYou plan to implement row-level security (RLS).\u003Cbr\u003EYou need to ensure that the sales representatives can see only their respective data.\u003Cbr\u003EWhich warehouse object do you require to implement RLS?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E ISTORED PROCEDURE",
      "\u003Cstrong\u003EB.\u003C/strong\u003E CONSTRAINT",
      "\u003Cstrong\u003EC.\u003C/strong\u003E SCHEMA",
      "\u003Cstrong\u003ED.\u003C/strong\u003E FUNCTION"
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "To implement Row-Level Security (RLS) in a Fabric warehouse, you need to use a function that defines the security logic for filtering the rows of data based on the user\u0027s identity or role. This function can be used in conjunction with a security policy to control access to specific rows in a table.\u003Cbr\u003EIn the case of sales representatives, the function would define the filtering criteria (e.g., based on a column such as SalesRepID or SalesRepName), ensuring that each representative can only see their respective data.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 99 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-99-discussion-p1133924.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 99,
    "QuestionText": "You have a Fabric workspace that contains a warehouse named Warehouse1. Data is loaded daily into Warehouse1 by using data pipelines and stored procedures.\u003Cbr\u003EYou discover that the daily data load takes longer than expected.\u003Cbr\u003EYou need to monitor Warehouse1 to identify the names of users that are actively running queries.\u003Cbr\u003EWhich view should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E sys.dm_exec_requests",
      "\u003Cstrong\u003EB.\u003C/strong\u003E queryinsights.long_running_queries",
      "\u003Cstrong\u003EC.\u003C/strong\u003E queryinsights.frequently_run_queries",
      "\u003Cstrong\u003ED.\u003C/strong\u003E sys.dm_exec_connections",
      "\u003Cstrong\u003EE.\u003C/strong\u003E sys.dm_exec_sessions"
    ],
    "SuggestedAnswer": "E",
    "ExplanationHtml": "sys.dm_exec_sessions provides real-time information about all active sessions, including the user, session ID, and status of the session. You can filter on session status to see users actively running queries.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 103 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-103-discussion-p1197794.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 103,
    "QuestionText": "You have a KQL database that contains a table named Readings.\u003Cbr\u003EYou need to build a KQL query to compare the Meter-Reading value of each row to the previous row base on the ilmestamp value A sample of the expected output is shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/b6f945dca82842f8b1fea0f98bea2d5e_question_1.jpg\u0022\u003E\u003Cbr\u003E\u003Cimg src=\u0022images/b6f945dca82842f8b1fea0f98bea2d5e_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/b6f945dca82842f8b1fea0f98bea2d5e_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/b6f945dca82842f8b1fea0f98bea2d5e_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/b6f945dca82842f8b1fea0f98bea2d5e_question_1.jpg",
      "images/b6f945dca82842f8b1fea0f98bea2d5e_question_2.jpg"
    ],
    "AnswerImages": [
      "images/b6f945dca82842f8b1fea0f98bea2d5e_answer_1.jpg",
      "images/b6f945dca82842f8b1fea0f98bea2d5e_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 104 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-104-discussion-p1184623.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 104,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a KQL database that contains two tables named Stream and Reference. Stream contains streaming data in the following format.\u003Cbr\u003E\u003Cimg src=\u0022images/725b17cd683a4dc0bbe5bef2f36377af_question_1.jpg\u0022\u003E\u003Cbr\u003EReference contains reference data in the following format.\u003Cbr\u003E\u003Cimg src=\u0022images/725b17cd683a4dc0bbe5bef2f36377af_question_2.jpg\u0022\u003E\u003Cbr\u003EBoth tables contain millions of rows.\u003Cbr\u003EYou have the following KQL queryset.\u003Cbr\u003E\u003Cimg src=\u0022images/725b17cd683a4dc0bbe5bef2f36377af_question_3.jpg\u0022\u003E\u003Cbr\u003EYou need to reduce how long it takes to run the KQL queryset.\u003Cbr\u003ESolution: You add the make_list() function to the output columns.\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E No"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "Adding an aggregation like make_list() would require additional processing and memory, which could make the query slower.",
    "QuestionImages": [
      "images/725b17cd683a4dc0bbe5bef2f36377af_question_1.jpg",
      "images/725b17cd683a4dc0bbe5bef2f36377af_question_2.jpg",
      "images/725b17cd683a4dc0bbe5bef2f36377af_question_3.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 108 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-108-discussion-p1299284.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 108,
    "QuestionText": "You have a Fabric workspace named Workspace1 that contains a lakehouse named Lakehouse1. You perform the following actions:\u003Cbr\u003E* Connect Workspace1 to a Git repository and select the main branch.\u003Cbr\u003E* Create a new branch named feature! and modify Lakehouse1.\u003Cbr\u003E* Merge the changes from feature1 into the main branch.\u003Cbr\u003EYou need to ensure that the changes are available in Workspace1. The solution must minimize changes to Workspace1 What should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Switch Workspace1 to the feature1 branch and refresh the workspace.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E From Workspace1, select Source control, and then select Updates",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Disconnect Workspace1 from the Git repository and reconnect Workspace1 to the main branch.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E From Workspace1, select Source control, and then select Commit"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 109 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-109-discussion-p1213243.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 109,
    "QuestionText": "You have a Fabric workspace named Workspace1 that contains the following items:\u003Cbr\u003E* A Microsoft Power Bl report named Report1\u003Cbr\u003E* A Power Bl dashboard named Dashboard1\u003Cbr\u003E* A semantic model named Modell\u003Cbr\u003E* A lakehouse name Lakehouse1\u003Cbr\u003EYour company requires that specific governance processes be implemented for the items. Which items can you endorse in Fabric?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Model1, Report1, and Dashboard1 only",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Lakehouse1, Modell, Report1 and Dashboard1",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Report1 and Dashboard1 only",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Lakehouse1, Modell, and Dashboard1 only",
      "\u003Cstrong\u003EE.\u003C/strong\u003E Lakehouse1, Model1, and Report1 only"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 110 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-110-discussion-p1325873.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 110,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a Fabric eventstream that loads data into a table named Bike_Location in a KQL database. The table contains the following columns:\u003Cbr\u003EBikepointID\u003Cbr\u003EStreet\u003Cbr\u003ENeighbourhood\u003Cbr\u003ENo_Bikes\u003Cbr\u003ENo_Empty_Docks\u003Cbr\u003ETimestamp\u003Cbr\u003EYou need to apply transformation and filter logic to prepare the data for consumption. The solution must return data for a neighbourhood named Sands End when No_Bikes is at least 15. The results must be ordered by No_Bikes in ascending order.\u003Cbr\u003ESolution: You use the following code segment:\u003Cbr\u003E\u003Cimg src=\u0022images/e6653cebd73545388f5be3229c47ddb3_question_1.jpg\u0022\u003E\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E no"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "This code does not meet the goal because it uses sort by without specifying the order, which defaults to ascending, but explicitly mentioning asc improves clarity.\u003Cbr\u003ECorrect code should look like:\u003Cbr\u003E\u003Cimg src=\u0022images/e6653cebd73545388f5be3229c47ddb3_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/e6653cebd73545388f5be3229c47ddb3_question_1.jpg"
    ],
    "AnswerImages": [
      "images/e6653cebd73545388f5be3229c47ddb3_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 122 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-122-discussion-p1318474.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 122,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou are processing streaming data from an external data provider.\u003Cbr\u003EYou have the following code segment.\u003Cbr\u003E\u003Cimg src=\u0022images/48f8f87df9dd4acc8625c53176542e2f_question_1.jpg\u0022\u003E\u003Cbr\u003EFor each of the following statements, select Yes if the statement is true. Otherwise, select No.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/48f8f87df9dd4acc8625c53176542e2f_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/48f8f87df9dd4acc8625c53176542e2f_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/48f8f87df9dd4acc8625c53176542e2f_answer_2.jpg\u0022\u003E\u003Cbr\u003ELitware from New York will be displayed at the top of the result set - Yes The data is sorted first by Location in descending order and then by UnitsSold in descending order. Since \u0022 New York \u0022 is alphabetically the last Location, it will appear first in the result set. Within \u0022 New York \u0022 , Litware has the highest UnitsSold (1000), so it will be displayed at the top.\u003Cbr\u003EFabrikam in Seattle will have value = 2 in the Rank column - No\u003Cbr\u003EThe row_rank_dense function assigns dense ranks based on UnitsSold within each location. In \u0022 Seattle \u0022 :\u003Cbr\u003EContoso has UnitsSold = 300 # Rank 1\u003Cbr\u003ELitware has UnitsSold = 100 # Rank 2\u003Cbr\u003EFabrikam also has UnitsSold = 100, so it shares the same rank (2) as Litware.\u003Cbr\u003ELitware in San Francisco will have the same value in the Rank column as Litware in New York - No The rank is calculated separately for each location. In \u0022 San Francisco \u0022 :\u003Cbr\u003EBoth Relecloud and Litware have UnitsSold = 500, so they share the same rank (1).\u003Cbr\u003EIn \u0022 New York \u0022 , Litware has the highest UnitsSold = 1000 # Rank 1.\u003Cbr\u003ESince ranks are calculated independently for each location, Litware in San Francisco does not share the same rank as Litware in New York.",
    "QuestionImages": [
      "images/48f8f87df9dd4acc8625c53176542e2f_question_1.jpg",
      "images/48f8f87df9dd4acc8625c53176542e2f_question_2.jpg"
    ],
    "AnswerImages": [
      "images/48f8f87df9dd4acc8625c53176542e2f_answer_1.jpg",
      "images/48f8f87df9dd4acc8625c53176542e2f_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 133 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-133-discussion-p1319839.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 133,
    "QuestionText": "Your company has three newly created data engineering teams named Team1, Team2, and Team3 that plan to use Fabric. The teams have the following personas:\u003Cbr\u003E* Team1 consists of members who currently use Microsoft Power BI. The team wants to transform data by using by a low-code approach.\u003Cbr\u003E* Team2 consists of members that have a background in Python programming. The team wants to use PySpark code to transform data.\u003Cbr\u003E* Team3 consists of members who currently use Azure Data Factory. The team wants to move data between source and sink environments by using the least amount of effort.\u003Cbr\u003EYou need to recommend tools for the teams based on their current personas.\u003Cbr\u003EWhat should you recommend for each team? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/ea85b5e6e34a4e44a79b3f92ed7dcc0e_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/ea85b5e6e34a4e44a79b3f92ed7dcc0e_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/ea85b5e6e34a4e44a79b3f92ed7dcc0e_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/ea85b5e6e34a4e44a79b3f92ed7dcc0e_question_1.jpg"
    ],
    "AnswerImages": [
      "images/ea85b5e6e34a4e44a79b3f92ed7dcc0e_answer_1.jpg",
      "images/ea85b5e6e34a4e44a79b3f92ed7dcc0e_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 2 Question 136 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-2-question-136-discussion-p1320732.html",
    "ExamCode": "DP-700",
    "Topic": 2,
    "QuestionNumber": 136,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou have a Fabric workspace that contains a warehouse named DW1. DW1 contains the following tables and columns.\u003Cbr\u003E\u003Cimg src=\u0022images/6308eb0c92e5471897572fb947e5835f_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to create an output that presents the summarized values of all the order quantities by year and product. The results must include a summary of the order quantities at the year level for all the products.\u003Cbr\u003EHow should you complete the code? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/6308eb0c92e5471897572fb947e5835f_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/6308eb0c92e5471897572fb947e5835f_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/6308eb0c92e5471897572fb947e5835f_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/6308eb0c92e5471897572fb947e5835f_question_1.jpg",
      "images/6308eb0c92e5471897572fb947e5835f_question_2.jpg"
    ],
    "AnswerImages": [
      "images/6308eb0c92e5471897572fb947e5835f_answer_1.jpg",
      "images/6308eb0c92e5471897572fb947e5835f_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 2 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-2-discussion-p1165820.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 2,
    "QuestionText": "You have a Fabric workspace that contains an eventhouse named Eventhouse1.\u003Cbr\u003EIn Eventhouse1, you plan to create a table named DeviceStreamData in a KQL database. The table will contain data based on the following sample.\u003Cbr\u003E\u003Cimg src=\u0022images/4eb40a05766f42cf94cf5b3d1ec86ebf_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/4eb40a05766f42cf94cf5b3d1ec86ebf_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/4eb40a05766f42cf94cf5b3d1ec86ebf_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/4eb40a05766f42cf94cf5b3d1ec86ebf_question_1.jpg"
    ],
    "AnswerImages": [
      "images/4eb40a05766f42cf94cf5b3d1ec86ebf_answer_1.jpg",
      "images/4eb40a05766f42cf94cf5b3d1ec86ebf_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 2 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-2-discussion-p1128782.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 2,
    "QuestionText": "You have three users named User1, User2, and User3.\u003Cbr\u003EYou have the Fabric workspaces shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/0240d62780c840f6bfe61ab1830f344e_question_1.jpg\u0022\u003E\u003Cbr\u003EYou have a security group named Group1 that contains User1 and User3.\u003Cbr\u003EThe Fabric admin creates the domains shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/0240d62780c840f6bfe61ab1830f344e_question_2.jpg\u0022\u003E\u003Cbr\u003EUser1 creates a new workspace named Workspace3.\u003Cbr\u003EYou add Group1 to the default domain of Domain1.\u003Cbr\u003EFor each of the following statements, select Yes if the statement is true. Otherwise, select No.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/0240d62780c840f6bfe61ab1830f344e_question_3.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/0240d62780c840f6bfe61ab1830f344e_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/0240d62780c840f6bfe61ab1830f344e_question_1.jpg",
      "images/0240d62780c840f6bfe61ab1830f344e_question_2.jpg",
      "images/0240d62780c840f6bfe61ab1830f344e_question_3.jpg"
    ],
    "AnswerImages": [
      "images/0240d62780c840f6bfe61ab1830f344e_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 3 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-3-discussion-p1144778.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 3,
    "QuestionText": "You have a Fabric workspace that contains a warehouse named Warehouse!. Warehousel contains a table named DimCustomers. DimCustomers contains the following columns:\u003Cbr\u003E* CustomerName\u003Cbr\u003E* CustomerlD\u003Cbr\u003E* BirthDate\u003Cbr\u003E* Email\u003Cbr\u003EYou need to configure security to meet the following requirements:\u003Cbr\u003E* BirthDate in DimCustomer must be masked and display 1900-01-01.\u003Cbr\u003E* Email in DimCustomer must be masked and display only the first leading character and the last five characters.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer are a. NOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/da6904ad1d9e4760adba05d1f1133da7_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/da6904ad1d9e4760adba05d1f1133da7_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/da6904ad1d9e4760adba05d1f1133da7_question_1.jpg"
    ],
    "AnswerImages": [
      "images/da6904ad1d9e4760adba05d1f1133da7_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 4 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-4-discussion-p1152917.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 4,
    "QuestionText": "You have an Azure key vault named KeyVaultl that contains secrets.\u003Cbr\u003EYou have a Fabric workspace named Workspace!. Workspace! contains a notebook named Notebookl that performs the following tasks:\u003Cbr\u003E* Loads stage data to the target tables in a lakehouse\u003Cbr\u003E* Triggers the refresh of a semantic model\u003Cbr\u003EYou plan to add functionality to Notebookl that will use the Fabric API to monitor the semantic model refreshes. You need to retrieve the registered application ID and secret from KeyVaultl to generate the authentication token. Solution: You use the following code segment:\u003Cbr\u003EUse notebookutils. credentials.getSecret and specify key vault URL and the name of a linked service.\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E No",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Yes"
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 11 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-11-discussion-p1139724.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 11,
    "QuestionText": "You are implementing the following data entities in a Fabric environment:\u003Cbr\u003EEntity1: Available in a lakehouse and contains data that will be used as a core organization entity Entity2: Available in a semantic model and contains data that meets organizational standards Entity3: Available in a Microsoft Power BI report and contains data that is ready for sharing and reuse Entity4: Available in a Power BI dashboard and contains approved data for executive-level decision making Your company requires that specific governance processes be implemented for the data.\u003Cbr\u003EYou need to apply endorsement badges to the entities based on each entity\u0027s use case.\u003Cbr\u003EWhich badge should you apply to each entity? To answer, drag the appropriate badges the correct entities. Each badge may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/2043536d97b24111aa74fa53ce58e902_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/2043536d97b24111aa74fa53ce58e902_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/2043536d97b24111aa74fa53ce58e902_question_1.jpg"
    ],
    "AnswerImages": [
      "images/2043536d97b24111aa74fa53ce58e902_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 17 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-17-discussion-p1171205.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 17,
    "QuestionText": "You need to recommend a Fabric streaming solution that will use the sources shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/5fe373e119e5459397a973f63b0943c7_question_1.jpg\u0022\u003E\u003Cbr\u003EThe solution must minimize development effort.\u003Cbr\u003EWhat should you include in the recommendation for each source? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/5fe373e119e5459397a973f63b0943c7_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/5fe373e119e5459397a973f63b0943c7_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/5fe373e119e5459397a973f63b0943c7_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/5fe373e119e5459397a973f63b0943c7_question_1.jpg",
      "images/5fe373e119e5459397a973f63b0943c7_question_2.jpg"
    ],
    "AnswerImages": [
      "images/5fe373e119e5459397a973f63b0943c7_answer_1.jpg",
      "images/5fe373e119e5459397a973f63b0943c7_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 19 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-19-discussion-p1133015.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 19,
    "QuestionText": "You have a table in a Fabric lakehouse that contains the following data.\u003Cbr\u003E\u003Cimg src=\u0022images/f0abd6ad9904428f9fe1ebd947e87b4d_question_1.jpg\u0022\u003E\u003Cbr\u003EYou have a notebook that contains the following code segment.\u003Cbr\u003E\u003Cimg src=\u0022images/f0abd6ad9904428f9fe1ebd947e87b4d_question_2.jpg\u0022\u003E\u003Cbr\u003EFor each of the following statements, select Yes if the statement is true. Otherwise, select No.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/f0abd6ad9904428f9fe1ebd947e87b4d_question_3.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/f0abd6ad9904428f9fe1ebd947e87b4d_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/f0abd6ad9904428f9fe1ebd947e87b4d_question_1.jpg",
      "images/f0abd6ad9904428f9fe1ebd947e87b4d_question_2.jpg",
      "images/f0abd6ad9904428f9fe1ebd947e87b4d_question_3.jpg"
    ],
    "AnswerImages": [
      "images/f0abd6ad9904428f9fe1ebd947e87b4d_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 23 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-23-discussion-p1131542.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 23,
    "QuestionText": "You need to ensure that usage of the data in the Amazon S3 bucket meets the technical requirements.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Create a workspace identity and enable high concurrency for the notebooks.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Create a shortcut and ensure that caching is disabled for the workspace.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Create a workspace identity and use the identity in a data pipeline.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Create a shortcut and ensure that caching is enabled for the workspace."
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "To ensure that the usage of the data in the Amazon S3 bucket meets the technical requirements, we must address two key points:",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 29 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-29-discussion-p1128232.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 29,
    "QuestionText": "You have a Fabric workspace named Workspace1 that contains a data pipeline named Pipeline1 and a lakehouse named Lakehouse1.\u003Cbr\u003EYou have a deployment pipeline named deployPipeline1 that deploys Workspace1 to Workspace2.\u003Cbr\u003EYou restructure Workspace1 by adding a folder named Folder1 and moving Pipeline1 to Folder1.\u003Cbr\u003EYou use deployPipeline1 to deploy Workspace1 to Workspace2.\u003Cbr\u003EWhat occurs to Workspace2?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Folder1 is created, Pipeline1 moves to Folder1, and Lakehouse1 is deployed.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Only Pipeline1 and Lakehouse1 are deployed.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Folder1 is created, and Pipeline1 and Lakehouse1 move to Folder1.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Only Folder1 is created and Pipeline1 moves to Folder1."
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "When you restructure Workspace1 by adding a new folder (Folder1) and moving Pipeline1 into it, deployPipeline1 will deploy the entire structure of Workspace1 to Workspace2, preserving the changes made in Workspace1. This includes:\u003Cbr\u003EFolder1 will be created in Workspace2, mirroring the structure in Workspace1.\u003Cbr\u003EPipeline1 will be moved into Folder1 in Workspace2, maintaining the same folder structure.\u003Cbr\u003ELakehouse1 will be deployed to Workspace2 as it exists in Workspace1.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 31 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-31-discussion-p1167493.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 31,
    "QuestionText": "You have a Fabric workspace named Workspace1. Your company acquires GitHub licenses.\u003Cbr\u003EYou need to configure source control for Workpace1 to use GitHub. The solution must follow the principle of least privilege. Which permissions do you require to ensure that you can commit code to GitHub?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Contents (Read) and Commit statuses (Read and write)",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Actions (Read and write) only",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Actions (Read and write) and Contents (Read and write)",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Contents (Read and write) only"
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 33 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-33-discussion-p1154617.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 33,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a KQL database that contains two tables named Stream and Reference. Stream contains streaming data in the following format.\u003Cbr\u003E\u003Cimg src=\u0022images/ce66f7e26c2e4040a74319dc7031fd13_question_1.jpg\u0022\u003E\u003Cbr\u003EReference contains reference data in the following format.\u003Cbr\u003E\u003Cimg src=\u0022images/ce66f7e26c2e4040a74319dc7031fd13_question_2.jpg\u0022\u003E\u003Cbr\u003EBoth tables contain millions of rows.\u003Cbr\u003EYou have the following KQL queryset.\u003Cbr\u003E\u003Cimg src=\u0022images/ce66f7e26c2e4040a74319dc7031fd13_question_3.jpg\u0022\u003E\u003Cbr\u003EYou need to reduce how long it takes to run the KQL queryset.\u003Cbr\u003ESolution: You change the join type to kind=outer.\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E No"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "An outer join will include unmatched rows from both tables, increasing the dataset size and processing time.\u003Cbr\u003EIt does not improve query performance.",
    "QuestionImages": [
      "images/ce66f7e26c2e4040a74319dc7031fd13_question_1.jpg",
      "images/ce66f7e26c2e4040a74319dc7031fd13_question_2.jpg",
      "images/ce66f7e26c2e4040a74319dc7031fd13_question_3.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 35 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-35-discussion-p1135308.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 35,
    "QuestionText": "You have a Fabric workspace that contains a warehouse named Warehouse1.\u003Cbr\u003EIn Warehouse1, you create a table named DimCustomer by running the following statement.\u003Cbr\u003E\u003Cimg src=\u0022images/463d25f4da1849659d5759e0b6a6b9d2_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to set the Customerkey column as a primary key of the DimCustomer table.\u003Cbr\u003EWhich three code segments should you run in sequence? To answer, move the appropriate code segments from the list of code segments to the answer area and arrange them in the correct order.\u003Cbr\u003E\u003Cimg src=\u0022images/463d25f4da1849659d5759e0b6a6b9d2_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/463d25f4da1849659d5759e0b6a6b9d2_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/463d25f4da1849659d5759e0b6a6b9d2_question_1.jpg",
      "images/463d25f4da1849659d5759e0b6a6b9d2_question_2.jpg"
    ],
    "AnswerImages": [
      "images/463d25f4da1849659d5759e0b6a6b9d2_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 37 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-37-discussion-p1156332.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 37,
    "QuestionText": "You have an Azure Data Lake Storage Gen2 account named storage1 and an Amazon S3 bucket named storage2.\u003Cbr\u003EYou have the Delta Parquet files shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/36f78777e9314405b88a21eeb8df9685_question_1.jpg\u0022\u003E\u003Cbr\u003EYou have a Fabric workspace named Workspace1 that has the cache for shortcuts enabled. Workspace1 contains a lakehouse named Lakehouse1. Lakehouse1 has the following shortcuts:\u003Cbr\u003EA shortcut to ProductFile aliased as Products\u003Cbr\u003EA shortcut to StoreFile aliased as Stores\u003Cbr\u003EA shortcut to TripsFile aliased as Trips\u003Cbr\u003EThe data from which shortcuts will be retrieved from the cache?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Trips and Stores only",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Products and Store only",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Stores only",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Products only",
      "\u003Cstrong\u003EE.\u003C/strong\u003E Products. Stores, and Trips"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "When the cache for shortcuts is enabled in Fabric, the data retrieval is governed by the caching behavior, which generally retains data for a specific period after it was last accessed. The data from the shortcuts will be retrieved from the cache if the data is stored in locations that support caching. Here\u0027s a breakdown based on the data\u0027s location:\u003Cbr\u003EProducts: The ProductFile is stored in Azure Data Lake Storage Gen2 (storage1). Since Azure Data Lake is a supported storage system in Fabric and the file is relatively small (50 MB), this data is most likely cached and can be retrieved from the cache.\u003Cbr\u003EStores: The StoreFile is stored in Amazon S3 (storage2), and even though it is stored in a different cloud provider, Fabric can cache data from Amazon S3 if caching is enabled. This data (25 MB) is likely cached and retrievable.\u003Cbr\u003ETrips: The TripsFile is stored in Amazon S3 (storage2) and is significantly larger (2 GB) compared to the other files. While Fabric can cache data from Amazon S3, the larger size of the file (2 GB) may exceed typical cache sizes or retention windows, causing this file to likely be retrieved directly from the source instead of the cache.",
    "QuestionImages": [
      "images/36f78777e9314405b88a21eeb8df9685_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 38 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-38-discussion-p1162031.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 38,
    "QuestionText": "You have a Fabric workspace that contains a warehouse named Warehouse1. Warehouse! contains a table named Customer. Customer contains the following data.\u003Cbr\u003E\u003Cimg src=\u0022images/1917232d96894a7ba93735dc81a36ba0_question_1.jpg\u0022\u003E\u003Cbr\u003EYou have an internal Microsoft Entra user named User1 that has an email address of \u003Ca href=\u0022/cdn-cgi/l/email-protection\u0022 class=\u0022__cf_email__\u0022 data-cfemail=\u00223d484e584f0c7d5e525349524e52135e5250\u0022\u003E[email\u0026nbsp;protected]\u003C/a\u003E.\u003Cbr\u003EYou need to provide User1 with access to the Customer table. The solution must prevent User1 from accessing the CreditCard column.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/1917232d96894a7ba93735dc81a36ba0_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/1917232d96894a7ba93735dc81a36ba0_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/1917232d96894a7ba93735dc81a36ba0_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/1917232d96894a7ba93735dc81a36ba0_question_1.jpg",
      "images/1917232d96894a7ba93735dc81a36ba0_question_2.jpg"
    ],
    "AnswerImages": [
      "images/1917232d96894a7ba93735dc81a36ba0_answer_1.jpg",
      "images/1917232d96894a7ba93735dc81a36ba0_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 38 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-38-discussion-p1142398.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 38,
    "QuestionText": "You are building a data orchestration pattern by using a Fabric data pipeline named Dynamic Data Copy as shown in the exhibit. (Click the Exhibit tab.)\u003Cbr\u003E\u003Cimg src=\u0022images/94af893ad71a4e39ad616f173fda7939_question_1.jpg\u0022\u003E\u003Cbr\u003EDynamic Data Copy does NOT use parametrization.\u003Cbr\u003EYou need to configure the ForEach activity to receive the list of tables to be copied.\u003Cbr\u003EHow should you complete the pipeline expression? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/94af893ad71a4e39ad616f173fda7939_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/94af893ad71a4e39ad616f173fda7939_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/94af893ad71a4e39ad616f173fda7939_question_1.jpg",
      "images/94af893ad71a4e39ad616f173fda7939_question_2.jpg"
    ],
    "AnswerImages": [
      "images/94af893ad71a4e39ad616f173fda7939_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 40 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-40-discussion-p1163152.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 40,
    "QuestionText": "You have a table in a Fabric lakehouse that contains the following data.\u003Cbr\u003E\u003Cimg src=\u0022images/cb7d5d4ed8fc433fb00c99bce4573583_question_1.jpg\u0022\u003E\u003Cbr\u003EYou have a notebook that contains the following code segment.\u003Cbr\u003E\u003Cimg src=\u0022images/cb7d5d4ed8fc433fb00c99bce4573583_question_2.jpg\u0022\u003E\u003Cbr\u003EFor each of the following statements, select Yes if the statement is true. Otherwise, select No.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/cb7d5d4ed8fc433fb00c99bce4573583_question_3.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/cb7d5d4ed8fc433fb00c99bce4573583_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/cb7d5d4ed8fc433fb00c99bce4573583_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/cb7d5d4ed8fc433fb00c99bce4573583_question_1.jpg",
      "images/cb7d5d4ed8fc433fb00c99bce4573583_question_2.jpg",
      "images/cb7d5d4ed8fc433fb00c99bce4573583_question_3.jpg"
    ],
    "AnswerImages": [
      "images/cb7d5d4ed8fc433fb00c99bce4573583_answer_1.jpg",
      "images/cb7d5d4ed8fc433fb00c99bce4573583_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 40 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-40-discussion-p1127143.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 40,
    "QuestionText": "You are implementing the following data entities in a Fabric environment:\u003Cbr\u003EEntity1: Available in a lakehouse and contains data that will be used as a core organization entity Entity2: Available in a semantic model and contains data that meets organizational standards Entity3: Available in a Microsoft Power BI report and contains data that is ready for sharing and reuse Entity4: Available in a Power BI dashboard and contains approved data for executive-level decision making Your company requires that specific governance processes be implemented for the data.\u003Cbr\u003EYou need to apply endorsement badges to the entities based on each entity\u0027s use case.\u003Cbr\u003EWhich badge should you apply to each entity? To answer, drag the appropriate badges the correct entities. Each badge may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/a0d67b0b1a574c3fa4f9632b58222b49_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/a0d67b0b1a574c3fa4f9632b58222b49_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/a0d67b0b1a574c3fa4f9632b58222b49_question_1.jpg"
    ],
    "AnswerImages": [
      "images/a0d67b0b1a574c3fa4f9632b58222b49_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 44 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-44-discussion-p1159615.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 44,
    "QuestionText": "You have a Fabric workspace named Workspace1.\u003Cbr\u003EYou plan to configure Git integration for Workspacel by using an Azure DevOps Git repository. An Azure DevOps admin creates the required artifacts to support the integration of Workspacel Which details do you require to perform the integration?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E the project, Git repository, branch, and Git folder",
      "\u003Cstrong\u003EB.\u003C/strong\u003E the organization, project. Git repository, and branch",
      "\u003Cstrong\u003EC.\u003C/strong\u003E the Git repository URL and the Git folder",
      "\u003Cstrong\u003ED.\u003C/strong\u003E the personal access token (PAT) for Git authentication and the Git repository URL"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 44 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-44-discussion-p1140707.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 44,
    "QuestionText": "You have a Fabric workspace that contains a lakehouse named Lakehouse1. Lakehouse1 contains a Delta table named Table1.\u003Cbr\u003EYou analyze Table1 and discover that Table1 contains 2,000 Parquet files of 1 MB each.\u003Cbr\u003EYou need to minimize how long it takes to query Table1.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Disable V-Order and run the OPTIMIZE command.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Disable V-Order and run the VACUUM command.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Run the OPTIMIZE and VACUUM commands."
    ],
    "SuggestedAnswer": "C",
    "ExplanationHtml": "Problem Overview:\u003Cbr\u003ESolution:\u003Cbr\u003ECommands and Their Roles:\u003Cbr\u003E- Compacts small Parquet files into larger files to improve query performance.\u003Cbr\u003E- It supports optional features like V-Order, which organizes data for efficient scanning.\u003Cbr\u003E- Removes old, unreferenced data files and metadata from the Delta table.\u003Cbr\u003E- Running VACUUM after OPTIMIZE ensures unnecessary files are cleaned up, reducing storage overhead and improving performance.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 45 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-45-discussion-p1175059.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 45,
    "QuestionText": "You have an Azure Data Lake Storage Gen2 account named storage1 and an Amazon S3 bucket named storage2.\u003Cbr\u003EYou have the Delta Parquet files shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/1a1610ce8e6247baafa2d6a1052ffcb0_question_1.jpg\u0022\u003E\u003Cbr\u003EYou have a Fabric workspace named Workspace1 that has the cache for shortcuts enabled. Workspace1 contains a lakehouse named Lakehouse1. Lakehouse1 has the following shortcuts:\u003Cbr\u003EA shortcut to ProductFile aliased as Products\u003Cbr\u003EA shortcut to StoreFile aliased as Stores\u003Cbr\u003EA shortcut to TripsFile aliased as Trips\u003Cbr\u003EThe data from which shortcuts will be retrieved from the cache?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Trips and Stores only",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Products and Store only",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Stores only",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Products only",
      "\u003Cstrong\u003EE.\u003C/strong\u003E Products. Stores, and Trips"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "When the cache for shortcuts is enabled in Fabric, the data retrieval is governed by the caching behavior, which generally retains data for a specific period after it was last accessed. The data from the shortcuts will be retrieved from the cache if the data is stored in locations that support caching. Here\u0027s a breakdown based on the data\u0027s location:\u003Cbr\u003EProducts: The ProductFile is stored in Azure Data Lake Storage Gen2 (storage1). Since Azure Data Lake is a supported storage system in Fabric and the file is relatively small (50 MB), this data is most likely cached and can be retrieved from the cache.\u003Cbr\u003EStores: The StoreFile is stored in Amazon S3 (storage2), and even though it is stored in a different cloud provider, Fabric can cache data from Amazon S3 if caching is enabled. This data (25 MB) is likely cached and retrievable.\u003Cbr\u003ETrips: The TripsFile is stored in Amazon S3 (storage2) and is significantly larger (2 GB) compared to the other files. While Fabric can cache data from Amazon S3, the larger size of the file (2 GB) may exceed typical cache sizes or retention windows, causing this file to likely be retrieved directly from the source instead of the cache.",
    "QuestionImages": [
      "images/1a1610ce8e6247baafa2d6a1052ffcb0_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 46 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-46-discussion-p1199076.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 46,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou have an Azure Event Hubs data source that contains weather data.\u003Cbr\u003EYou ingest the data from the data source by using an eventstream named Eventstream1. Eventstream1 uses a lakehouse as the destination.\u003Cbr\u003EYou need to batch ingest only rows from the data source where the City attribute has a value of Kansas. The filter must be added before the destination. The solution must minimize development effort.\u003Cbr\u003EWhat should you use for the data processor and filtering? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/e56ef50f3e084b488829b6de09f8cd00_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/e56ef50f3e084b488829b6de09f8cd00_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/e56ef50f3e084b488829b6de09f8cd00_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/e56ef50f3e084b488829b6de09f8cd00_question_1.jpg"
    ],
    "AnswerImages": [
      "images/e56ef50f3e084b488829b6de09f8cd00_answer_1.jpg",
      "images/e56ef50f3e084b488829b6de09f8cd00_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 47 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-47-discussion-p1166125.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 47,
    "QuestionText": "You have a KQL database that contains a table named Readings.\u003Cbr\u003EYou need to build a KQL query to compare the Meter-Reading value of each row to the previous row base on the ilmestamp value A sample of the expected output is shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/b879bc14743e40f29216f9d5ab4bbbd8_question_1.jpg\u0022\u003E\u003Cbr\u003E\u003Cimg src=\u0022images/b879bc14743e40f29216f9d5ab4bbbd8_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/b879bc14743e40f29216f9d5ab4bbbd8_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/b879bc14743e40f29216f9d5ab4bbbd8_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/b879bc14743e40f29216f9d5ab4bbbd8_question_1.jpg",
      "images/b879bc14743e40f29216f9d5ab4bbbd8_question_2.jpg"
    ],
    "AnswerImages": [
      "images/b879bc14743e40f29216f9d5ab4bbbd8_answer_1.jpg",
      "images/b879bc14743e40f29216f9d5ab4bbbd8_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 49 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-49-discussion-p1158993.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 49,
    "QuestionText": "You need to create the product dimension.\u003Cbr\u003EHow should you complete the Apache Spark SQL code? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/53b40354d0164cb8a4ed462861e91547_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/53b40354d0164cb8a4ed462861e91547_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003EA screenshot of a computer Description automatically generated\u003Cbr\u003E\u003Cimg src=\u0022images/53b40354d0164cb8a4ed462861e91547_answer_2.jpg\u0022\u003E\u003Cbr\u003EJoin between Products and ProductSubCategories:\u003Cbr\u003EUse an INNER JOIN.\u003Cbr\u003EThe goal is to include only products that are assigned to a subcategory. An INNER JOIN ensures that only matching records (i.e., products with a valid subcategory) are included.\u003Cbr\u003EJoin between ProductSubCategories and ProductCategories:\u003Cbr\u003EUse an INNER JOIN.\u003Cbr\u003ESimilar to the above logic, we want to include only subcategories assigned to a valid product category. An INNER JOIN ensures this condition is met.\u003Cbr\u003EWHERE Clause\u003Cbr\u003ECondition: IsActive = 1\u003Cbr\u003EOnly active products (where IsActive equals 1) should be included in the gold layer. This filters out inactive products.",
    "QuestionImages": [
      "images/53b40354d0164cb8a4ed462861e91547_question_1.jpg"
    ],
    "AnswerImages": [
      "images/53b40354d0164cb8a4ed462861e91547_answer_1.jpg",
      "images/53b40354d0164cb8a4ed462861e91547_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 49 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-49-discussion-p1135309.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 49,
    "QuestionText": "You have a Fabric F32 capacity that contains a workspace. The workspace contains a warehouse named DW1 that is modelled by using MD5 hash surrogate keys.\u003Cbr\u003EDW1 contains a single fact table that has grown from 200 million rows to 500 million rows during the past year.\u003Cbr\u003EYou have Microsoft Power BI reports that are based on Direct Lake. The reports show year-over-year values.\u003Cbr\u003EUsers report that the performance of some of the reports has degraded over time and some visuals show errors.\u003Cbr\u003EYou need to resolve the performance issues. The solution must meet the following requirements:\u003Cbr\u003EProvide the best query performance.\u003Cbr\u003EMinimize operational costs.\u003Cbr\u003EWhich should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Change the MD5 hash to SHA256.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Increase the capacity.C Enable V-Order",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Modify the surrogate keys to use a different data type.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Create views."
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "In this case, the key issue causing performance degradation likely stems from the use of MD5 hash surrogate keys. MD5 hashes are 128-bit values, which can be inefficient for large datasets like the 500 million rows in your fact table. Using a more efficient data type for surrogate keys (such as integer or bigint) would reduce the storage and processing overhead, leading to better query performance. This approach will improve performance while minimizing operational costs because it reduces the complexity of querying and indexing, as smaller data types are generally faster and more efficient to process.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 55 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-55-discussion-p1159816.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 55,
    "QuestionText": "You need to ensure that usage of the data in the Amazon S3 bucket meets the technical requirements.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Create a workspace identity and enable high concurrency for the notebooks.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Create a shortcut and ensure that caching is disabled for the workspace.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Create a workspace identity and use the identity in a data pipeline.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Create a shortcut and ensure that caching is enabled for the workspace."
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "To ensure that the usage of the data in the Amazon S3 bucket meets the technical requirements, we must address two key points:\u003Cbr\u003EMinimize egress costs associated with cross-cloud data access: Using a shortcut ensures that Fabric does not replicate the data from the S3 bucket into the lakehouse but rather provides direct access to the data in its original location. This minimizes cross-cloud data transfer and avoids additional egress costs.\u003Cbr\u003EPrevent saving a copy of the raw data in the lakehouses: Disabling caching ensures that the raw data is not copied or persisted in the Fabric workspace. The data is accessed on-demand directly from the Amazon S3 bucket.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 60 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-60-discussion-p1167928.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 60,
    "QuestionText": "You need to recommend a solution for handling old files. The solution must meet the technical requirements.\u003Cbr\u003EWhat should you include in the recommendation?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E a notebook that runs the VACUUM command",
      "\u003Cstrong\u003EB.\u003C/strong\u003E a data pipeline that includes a Delete data activity",
      "\u003Cstrong\u003EC.\u003C/strong\u003E a notebook that runs the OPTIMIZE command",
      "\u003Cstrong\u003ED.\u003C/strong\u003E a data pipeline that includes a Copy data activity"
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 61 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-61-discussion-p1163586.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 61,
    "QuestionText": "You have a Fabric workspace that contains a takehouse and a semantic model named Model1.\u003Cbr\u003EYou use a notebook named Notebook1 to ingest and transform data from an external data source.\u003Cbr\u003EYou need to execute Notebook1 as part of a data pipeline named Pipeline1. The process must meet the following requirements:\u003Cbr\u003E* Run daily at 07:00 AM UTC.\u003Cbr\u003E* Attempt to retry Notebook1 twice if the notebook fails.\u003Cbr\u003E* After Notebook1 executes successfully, refresh Model1.\u003Cbr\u003EWhich three actions should you perform? Each correct answer presents part of the solution. NOTE: Each correct selection is worth one point.",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Set the Retry setting of the Semantic model refresh activity to 2.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Place the Semantic model refresh activity after the Notebook activity and link the activities by using the On success condition.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E From the Schedule settings of Pipeline1, set the time zone to UTC.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E From the Schedule settings of Notebook1, set the time zone to UTC.",
      "\u003Cstrong\u003EE.\u003C/strong\u003E Place the Semantic model refresh activity after the Notebook activity and link the activities by using an On completion condition.",
      "\u003Cstrong\u003EF.\u003C/strong\u003E Set the Retry setting of the Notebook activity to 2."
    ],
    "SuggestedAnswer": "B,C,F",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 61 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-61-discussion-p1151178.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 61,
    "QuestionText": "You have a Fabric workspace that contains a warehouse named Warehouse1.\u003Cbr\u003EYou have an on-premises Microsoft SQL Server database named Database1 that is accessed by using an on-premises data gateway.\u003Cbr\u003EYou need to copy data from Database1 to Warehouse1.\u003Cbr\u003EWhich item should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E an Apache Spark job definition",
      "\u003Cstrong\u003EB.\u003C/strong\u003E a data pipeline",
      "\u003Cstrong\u003EC.\u003C/strong\u003E a Dataflow Gen1 dataflow",
      "\u003Cstrong\u003ED.\u003C/strong\u003E an eventstream"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "To copy data from an on-premises Microsoft SQL Server database (Database1) to a warehouse (Warehouse1) in Fabric, a data pipeline is the most appropriate tool. A data pipeline in Fabric is designed to move data between various data sources and destinations, including on-premises databases like SQL Server, and cloud-based storage like Fabric warehouses. The data pipeline can handle the connection through an on-premises data gateway, which is required to access on-premises data. This solution facilitates the orchestration of data movement and transformations if needed.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 63 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-63-discussion-p1180442.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 63,
    "QuestionText": "You need to schedule the population of the medallion layers to meet the technical requirements.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Schedule a data pipeline that calls other data pipelines.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Schedule a notebook.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Schedule an Apache Spark job.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Schedule multiple data pipelines."
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "The technical requirements specify that:\u003Cbr\u003EMedallion layers must be fully populated sequentially (bronze \u2192 silver \u2192 gold). Each layer must be populated before the next.\u003Cbr\u003EIf any step fails, the process must notify the data engineers.\u003Cbr\u003EData imports should run simultaneously when possible.\u003Cbr\u003EWhy Use a Data Pipeline That Calls Other Data Pipelines?\u003Cbr\u003EA data pipeline provides a modular and reusable approach to orchestrating the sequential population of medallion layers.\u003Cbr\u003EBy calling other pipelines, each pipeline can focus on populating a specific layer (bronze, silver, or gold), simplifying development and maintenance.\u003Cbr\u003EA parent pipeline can handle:\u003Cbr\u003E- Sequential execution of child pipelines.\u003Cbr\u003E- Error handling to send email notifications upon failures.\u003Cbr\u003E- Parallel execution of tasks where possible (e.g., simultaneous imports into the bronze layer).\u003Cbr\u003ETopic 1, Contoso, Ltd\u003Cbr\u003EOverview\u003Cbr\u003EThis is a case study. Case studies are not timed separately. You can use as much exam time as you would like to complete each case. However, there may be additional case studies and sections on this exam. You must manage your time to ensure that you are able to complete all questions included on this exam in the time provided.\u003Cbr\u003ETo answer the questions included in a case study, you will need to reference information that is provided in the case study. Case studies might contain exhibits and other resources that provide more information about the scenario that is described in the case study. Each question is independent of the other questions in this case study.\u003Cbr\u003EAt the end of this case study, a review screen will appear. This screen allows you to review your answers and to make changes before you move to the next section of the exam. After you begin a new section, you cannot return to this section.\u003Cbr\u003ETo start the case study\u003Cbr\u003ETo display the first question in this case study, click the Next button. Use the buttons in the left pane to explore the content of the case study before you answer the questions. Clicking these buttons displays information such as business requirements, existing environment, and problem statements. If the case study has an All Information tab, note that the information displayed is identical to the information displayed on the subsequent tabs. When you are ready to answer a question, click the Question button to return to the question.\u003Cbr\u003EOverview. Company Overview\u003Cbr\u003EContoso, Ltd. is an online retail company that wants to modernize its analytics platform by moving to Fabric. The company plans to begin using Fabric for marketing analytics.\u003Cbr\u003EOverview. IT Structure\u003Cbr\u003EThe company\u0027s IT department has a team of data analysts and a team of data engineers that use analytics systems.\u003Cbr\u003EThe data engineers perform the ingestion, transformation, and loading of data. They prefer to use Python or SQL to transform the data.\u003Cbr\u003EThe data analysts query data and create semantic models and reports. They are qualified to write queries in Power Query and T-SQL.\u003Cbr\u003EExisting Environment. Fabric\u003Cbr\u003EContoso has an F64 capacity named Cap1. All Fabric users are allowed to create items.\u003Cbr\u003EContoso has two workspaces named WorkspaceA and WorkspaceB that currently use Pro license mode.\u003Cbr\u003EExisting Environment. Source Systems\u003Cbr\u003EContoso has a point of sale (POS) system named POS1 that uses an instance of SQL Server on Azure Virtual Machines in the same Microsoft Entra tenant as Fabric. The host virtual machine is on a private virtual network that has public access blocked. POS1 contains all the sales transactions that were processed on the company\u0027s website.\u003Cbr\u003EThe company has a software as a service (SaaS) online marketing app named MAR1. MAR1 has seven entities. The entities contain data that relates to email open rates and interaction rates, as well as website interactions. The data can be exported from MAR1 by calling REST APIs. Each entity has a different endpoint.\u003Cbr\u003EContoso has been using MAR1 for one year. Data from prior years is stored in Parquet files in an Amazon Simple Storage Service (Amazon S3) bucket. There are 12 files that range in size from 300 MB to 900 MB and relate to email interactions.\u003Cbr\u003EExisting Environment. Product Data\u003Cbr\u003EPOS1 contains a product list and related data. The data comes from the following three tables:\u003Cbr\u003EProducts\u003Cbr\u003EProductCategories\u003Cbr\u003EProductSubcategories\u003Cbr\u003EIn the data, products are related to product subcategories, and subcategories are related to product categories.\u003Cbr\u003EExisting Environment. Azure\u003Cbr\u003EContoso has a Microsoft Entra tenant that has the following mail-enabled security groups:\u003Cbr\u003EDataAnalysts: Contains the data analysts\u003Cbr\u003EDataEngineers: Contains the data engineers\u003Cbr\u003EContoso has an Azure subscription.\u003Cbr\u003EThe company has an existing Azure DevOps organization and creates a new project for repositories that relate to Fabric.\u003Cbr\u003EExisting Environment. User Problems\u003Cbr\u003EThe VP of marketing at Contoso requires analysis on the effectiveness of different types of email content. It typically takes a week to manually compile and analyze the data. Contoso wants to reduce the time to less than one day by using Fabric.\u003Cbr\u003EThe data engineering team has successfully exported data from MAR1. The team experiences transient connectivity errors, which causes the data exports to fail.\u003Cbr\u003ERequirements. Planned Changes\u003Cbr\u003EContoso plans to create the following two lakehouses:\u003Cbr\u003ELakehouse1: Will store both raw and cleansed data from the sources\u003Cbr\u003ELakehouse2: Will serve data in a dimensional model to users for analytical queries Additional items will be added to facilitate data ingestion and transformation.\u003Cbr\u003EContoso plans to use Azure Repos for source control in Fabric.\u003Cbr\u003ERequirements. Technical Requirements\u003Cbr\u003EThe new lakehouses must follow a medallion architecture by using the following three layers: bronze, silver, and gold. There will be extensive data cleansing required to populate the MAR1 data in the silver layer, including deduplication, the handling of missing values, and the standardizing of capitalization.\u003Cbr\u003EEach layer must be fully populated before moving on to the next layer. If any step in populating the lakehouses fails, an email must be sent to the data engineers.\u003Cbr\u003EData imports must run simultaneously, when possible.\u003Cbr\u003EThe use of email data from the Amazon S3 bucket must meet the following requirements:\u003Cbr\u003EMinimize egress costs associated with cross-cloud data access.\u003Cbr\u003EPrevent saving a copy of the raw data in the lakehouses.\u003Cbr\u003EItems that relate to data ingestion must meet the following requirements:\u003Cbr\u003EThe items must be source controlled alongside other workspace items.\u003Cbr\u003EIngested data must land in the bronze layer of Lakehouse1 in the Delta format.\u003Cbr\u003ENo changes other than changes to the file formats must be implemented before the data lands in the bronze layer.\u003Cbr\u003EDevelopment effort must be minimized and a built-in connection must be used to import the source data.\u003Cbr\u003EIn the event of a connectivity error, the ingestion processes must attempt the connection again.\u003Cbr\u003ELakehouses, data pipelines, and notebooks must be stored in WorkspaceA. Semantic models, reports, and dataflows must be stored in WorkspaceB.\u003Cbr\u003EOnce a week, old files that are no longer referenced by a Delta table log must be removed.\u003Cbr\u003ERequirements. Data Transformation\u003Cbr\u003EIn the POS1 product data, ProductID values are unique. The product dimension in the gold layer must include only active products from product list. Active products are identified by an IsActive value of 1.\u003Cbr\u003ESome product categories and subcategories are NOT assigned to any product. They are NOT analytically relevant and must be omitted from the product dimension in the gold layer.\u003Cbr\u003ERequirements. Data Security\u003Cbr\u003ESecurity in Fabric must meet the following requirements:\u003Cbr\u003EThe data engineers must have read and write access to all the lakehouses, including the underlying files.\u003Cbr\u003EThe data analysts must only have read access to the Delta tables in the gold layer.\u003Cbr\u003EThe data analysts must NOT have access to the data in the bronze and silver layers.\u003Cbr\u003EThe data engineers must be able to commit changes to source control in WorkspaceA.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 64 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-64-discussion-p1136413.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 64,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou have a Fabric workspace that contains a warehouse named Warehouse1. Warehouse1 contains the following tables and columns.\u003Cbr\u003E\u003Cimg src=\u0022images/bdad7661ad6d4ac4b5e36f7336bf889a_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to denormalize the tables and include the ContractType and StartDate columns in the Employee table. The solution must meet the following requirements:\u003Cbr\u003EEnsure that the StartDate column is of the date data type.\u003Cbr\u003EEnsure that all the rows from the Employee table are preserved and include any matching rows from the Contract table.\u003Cbr\u003EEnsure that the result set displays the total number of employees per contract type for all the contract types that have more than two employees.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/bdad7661ad6d4ac4b5e36f7336bf889a_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/bdad7661ad6d4ac4b5e36f7336bf889a_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/bdad7661ad6d4ac4b5e36f7336bf889a_question_1.jpg",
      "images/bdad7661ad6d4ac4b5e36f7336bf889a_question_2.jpg"
    ],
    "AnswerImages": [
      "images/bdad7661ad6d4ac4b5e36f7336bf889a_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 64 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-64-discussion-p1130132.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 64,
    "QuestionText": "Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\u003Cbr\u003EAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\u003Cbr\u003EYou have a KQL database that contains two tables named Stream and Reference. Stream contains streaming data in the following format.\u003Cbr\u003E\u003Cimg src=\u0022images/113ba56c5aed4107b4ab6201c67cdc71_question_1.jpg\u0022\u003E\u003Cbr\u003EReference contains reference data in the following format.\u003Cbr\u003E\u003Cimg src=\u0022images/113ba56c5aed4107b4ab6201c67cdc71_question_2.jpg\u0022\u003E\u003Cbr\u003EBoth tables contain millions of rows.\u003Cbr\u003EYou have the following KQL queryset.\u003Cbr\u003E\u003Cimg src=\u0022images/113ba56c5aed4107b4ab6201c67cdc71_question_3.jpg\u0022\u003E\u003Cbr\u003EYou need to reduce how long it takes to run the KQL queryset.\u003Cbr\u003ESolution: You change project to extend.\u003Cbr\u003EDoes this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Yes",
      "\u003Cstrong\u003EB.\u003C/strong\u003E No"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "Using extend retains all columns in the table, potentially increasing the size of the output unnecessarily. project is more efficient because it selects only the required columns.",
    "QuestionImages": [
      "images/113ba56c5aed4107b4ab6201c67cdc71_question_1.jpg",
      "images/113ba56c5aed4107b4ab6201c67cdc71_question_2.jpg",
      "images/113ba56c5aed4107b4ab6201c67cdc71_question_3.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 65 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-65-discussion-p1181344.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 65,
    "QuestionText": "You are building a data loading pattern by using a Fabric data pipeline. The source is an Azure SQL database that contains 25 tables. The destination is a lakehouse.\u003Cbr\u003EIn a warehouse, you create a control table named Control.Object as shown in the exhibit. (Click the Exhibit tab.) You need to build a data pipeline that will support the dynamic ingestion of the tables listed in the control table by using a single execution.\u003Cbr\u003EWhich three actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.\u003Cbr\u003E\u003Cimg src=\u0022images/a28a3d31e51749fdad60e39cec819a8f_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/a28a3d31e51749fdad60e39cec819a8f_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/a28a3d31e51749fdad60e39cec819a8f_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/a28a3d31e51749fdad60e39cec819a8f_question_1.jpg"
    ],
    "AnswerImages": [
      "images/a28a3d31e51749fdad60e39cec819a8f_answer_1.jpg",
      "images/a28a3d31e51749fdad60e39cec819a8f_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 66 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-66-discussion-p1161621.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 66,
    "QuestionText": "You have a Fabric workspace named Workspace1 that contains the items shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/f5cbf325bd3549d1904ba3f1152c0209_question_1.jpg\u0022\u003E\u003Cbr\u003EFor Model1, the Keep your Direct Lake data up to date option is disabled.\u003Cbr\u003EYou need to configure the execution of the items to meet the following requirements:\u003Cbr\u003ENotebook1 must execute every weekday at 8:00 AM.\u003Cbr\u003ENotebook2 must execute when a file is saved to an Azure Blob Storage container.\u003Cbr\u003EModel1 must refresh when Notebook1 has executed successfully.\u003Cbr\u003EHow should you orchestrate each item? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/f5cbf325bd3549d1904ba3f1152c0209_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/f5cbf325bd3549d1904ba3f1152c0209_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/f5cbf325bd3549d1904ba3f1152c0209_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/f5cbf325bd3549d1904ba3f1152c0209_question_1.jpg",
      "images/f5cbf325bd3549d1904ba3f1152c0209_question_2.jpg"
    ],
    "AnswerImages": [
      "images/f5cbf325bd3549d1904ba3f1152c0209_answer_1.jpg",
      "images/f5cbf325bd3549d1904ba3f1152c0209_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 68 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-68-discussion-p1169211.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 68,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou have an Azure Event Hubs data source that contains weather data.\u003Cbr\u003EYou ingest the data from the data source by using an eventstream named Eventstream1. Eventstream1 uses a lakehouse as the destination.\u003Cbr\u003EYou need to batch ingest only rows from the data source where the City attribute has a value of Kansas. The filter must be added before the destination. The solution must minimize development effort.\u003Cbr\u003EWhat should you use for the data processor and filtering? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/b57b547bcc9446d192699a0acbc9d130_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/b57b547bcc9446d192699a0acbc9d130_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/b57b547bcc9446d192699a0acbc9d130_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/b57b547bcc9446d192699a0acbc9d130_question_1.jpg"
    ],
    "AnswerImages": [
      "images/b57b547bcc9446d192699a0acbc9d130_answer_1.jpg",
      "images/b57b547bcc9446d192699a0acbc9d130_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 70 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-70-discussion-p1138044.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 70,
    "QuestionText": "You need to recommend a Fabric streaming solution that will use the sources shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/31172b08f52c441f8c89f20a76979c06_question_1.jpg\u0022\u003E\u003Cbr\u003EThe solution must minimize development effort.\u003Cbr\u003EWhat should you include in the recommendation for each source? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/31172b08f52c441f8c89f20a76979c06_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/31172b08f52c441f8c89f20a76979c06_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/31172b08f52c441f8c89f20a76979c06_question_1.jpg",
      "images/31172b08f52c441f8c89f20a76979c06_question_2.jpg"
    ],
    "AnswerImages": [
      "images/31172b08f52c441f8c89f20a76979c06_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 71 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-71-discussion-p1170629.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 71,
    "QuestionText": "You have a Fabric warehouse named DW1 that contains four staging tables named ProductCategory, ProductSubcategory, Product, and SalesOrder. ProductCategory, ProductSubcategory, and Product are used often in analytical queries.\u003Cbr\u003EYou need to implement a star schema for DW1. The solution must minimize development effort.\u003Cbr\u003EWhich design approach should you use? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/d7c73188101448bb974e5c16c73d1cf9_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/d7c73188101448bb974e5c16c73d1cf9_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/d7c73188101448bb974e5c16c73d1cf9_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/d7c73188101448bb974e5c16c73d1cf9_question_1.jpg"
    ],
    "AnswerImages": [
      "images/d7c73188101448bb974e5c16c73d1cf9_answer_1.jpg",
      "images/d7c73188101448bb974e5c16c73d1cf9_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 71 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-71-discussion-p1146513.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 71,
    "QuestionText": "You have a Fabric workspace that contains a warehouse named DW1. DW1 is loaded by using a notebook named Notebook1.\u003Cbr\u003EYou need to identify which version of Delta was used when Notebook1 was executed.\u003Cbr\u003EWhat should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Real-Time hub",
      "\u003Cstrong\u003EB.\u003C/strong\u003E OneLake data hub",
      "\u003Cstrong\u003EC.\u003C/strong\u003E the Admin monitoring workspace",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Fabric Monitor",
      "\u003Cstrong\u003EE.\u003C/strong\u003E the Microsoft Fabric Capacity Metrics app"
    ],
    "SuggestedAnswer": "C",
    "ExplanationHtml": "To identify the version of Delta used when Notebook1 was executed, you should use the Admin monitoring workspace. The Admin monitoring workspace allows you to track and monitor detailed information about the execution of notebooks and jobs, including the underlying versions of Delta or other technologies used. It provides insights into execution details, including versions and configurations used during job runs, making it the most appropriate choice for identifying the Delta version used during the execution of Notebook1.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 74 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-74-discussion-p1164464.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 74,
    "QuestionText": "You are implementing the following data entities in a Fabric environment:\u003Cbr\u003EEntity1: Available in a lakehouse and contains data that will be used as a core organization entity Entity2: Available in a semantic model and contains data that meets organizational standards Entity3: Available in a Microsoft Power BI report and contains data that is ready for sharing and reuse Entity4: Available in a Power BI dashboard and contains approved data for executive-level decision making Your company requires that specific governance processes be implemented for the data.\u003Cbr\u003EYou need to apply endorsement badges to the entities based on each entity\u0027s use case.\u003Cbr\u003EWhich badge should you apply to each entity? To answer, drag the appropriate badges the correct entities.\u003Cbr\u003EEach badge may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/f79a333d26c74ffe8039d5d305eb3fbb_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/f79a333d26c74ffe8039d5d305eb3fbb_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/f79a333d26c74ffe8039d5d305eb3fbb_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/f79a333d26c74ffe8039d5d305eb3fbb_question_1.jpg"
    ],
    "AnswerImages": [
      "images/f79a333d26c74ffe8039d5d305eb3fbb_answer_1.jpg",
      "images/f79a333d26c74ffe8039d5d305eb3fbb_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 76 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-76-discussion-p1150370.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 76,
    "QuestionText": "You have a Fabric workspace that contains a lakehouse named Lakehouse1. Lakehouse1 contains a Delta table named Table1.\u003Cbr\u003EYou analyze Table1 and discover that Table1 contains 2,000 Parquet files of 1 MB each.\u003Cbr\u003EYou need to minimize how long it takes to query Table1.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Disable V-Order and run the OPTIMIZE command.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Disable V-Order and run the VACUUM command.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Run the OPTIMIZE and VACUUM commands."
    ],
    "SuggestedAnswer": "C",
    "ExplanationHtml": "Problem Overview:\u003Cbr\u003ETable1 has 2,000 small Parquet files (1 MB each).\u003Cbr\u003EQuery performance suffers when the table contains numerous small files because the query engine must process each file individually, leading to significant overhead.\u003Cbr\u003ESolution:\u003Cbr\u003ETo improve performance, file compaction is necessary to reduce the number of small files and create larger, optimized files.\u003Cbr\u003ECommands and Their Roles:\u003Cbr\u003EOPTIMIZE Command:\u003Cbr\u003E- Compacts small Parquet files into larger files to improve query performance.\u003Cbr\u003E- It supports optional features like V-Order, which organizes data for efficient scanning.\u003Cbr\u003EVACUUM Command:\u003Cbr\u003E- Removes old, unreferenced data files and metadata from the Delta table.\u003Cbr\u003E- Running VACUUM after OPTIMIZE ensures unnecessary files are cleaned up, reducing storage overhead and improving performance.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 78 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-78-discussion-p1213647.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 78,
    "QuestionText": "You have a Fabric notebook named Notebook1 that has been executing successfully for the last week.\u003Cbr\u003EDuring the last run, Notebook1executed nine jobs.\u003Cbr\u003EYou need to view the jobs in a timeline chart.\u003Cbr\u003EWhat should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Real-Time hub",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Monitoring hub",
      "\u003Cstrong\u003EC.\u003C/strong\u003E the job history from the application run",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Spark History Server",
      "\u003Cstrong\u003EE.\u003C/strong\u003E the run series from the details of the application run"
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "The run series from the details of the application run is the most detailed and relevant feature for visualizing job execution in a timeline format, making it the correct choice for this scenario. It provides an intuitive way to analyze job execution patterns and improve the efficiency of the notebook.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 78 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-78-discussion-p1170973.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 78,
    "QuestionText": "You plan to process the following three datasets by using Fabric:\u003Cbr\u003E* Dataset1: This dataset will be added to Fabric and will have a unique primary key between the source and the destination. The unique primary key will be an integer and will start from 1 and have an increment of 1.\u003Cbr\u003E* Dataset2: This dataset contains semi-structured data that uses bulk data transfer. The dataset must be handled in one process between the source and the destination. The data transformation process will include the use of custom visuals to understand and work with the dataset in development mode.\u003Cbr\u003E* Dataset3. This dataset is in a takehouse. The data will be bulk loaded. The data transformation process will include row-based windowing functions during the loading process.\u003Cbr\u003EYou need to identify which type of item to use for the datasets. The solution must minimize development effort and use built-in functionality, when possible. What should you identify for each dataset? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/d98b5bb8455b467baf1bdff5fb1a4425_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/d98b5bb8455b467baf1bdff5fb1a4425_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/d98b5bb8455b467baf1bdff5fb1a4425_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/d98b5bb8455b467baf1bdff5fb1a4425_question_1.jpg"
    ],
    "AnswerImages": [
      "images/d98b5bb8455b467baf1bdff5fb1a4425_answer_1.jpg",
      "images/d98b5bb8455b467baf1bdff5fb1a4425_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 78 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-78-discussion-p1138332.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 78,
    "QuestionText": "You have a Fabric workspace that contains a lakehouse named Lakehouse1.\u003Cbr\u003EIn an external data source, you have data files that are 500 GB each. A new file is added every day.\u003Cbr\u003EYou need to ingest the data into Lakehouse1 without applying any transformations. The solution must meet the following requirements Trigger the process when a new file is added.\u003Cbr\u003EProvide the highest throughput.\u003Cbr\u003EWhich type of item should you use to ingest the data?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Data pipeline",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Environment",
      "\u003Cstrong\u003EC.\u003C/strong\u003E KQL queryset",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Dataflow Gen2"
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "To efficiently ingest large data files (500 GB each) into Lakehouse1 with high throughput and trigger the process when a new file is added, a Data pipeline is the most suitable solution. Data pipelines in Fabric are ideal for orchestrating data movement and can be configured to automatically trigger based on file arrivals or other events. This solution meets both requirements: ingesting the data without transformations (since you just need to copy the data) and triggering the process when new files are added.\u003Cbr\u003ETopic 1, Litware, Inc\u003Cbr\u003EOverview\u003Cbr\u003EThis is a case study. Case studies are not timed separately. You can use as much exam time as you would like to complete each case. However, there may be additional case studies and sections on this exam. You must manage your time to ensure that you are able to complete all questions included on this exam in the time provided.\u003Cbr\u003ETo answer the questions included in a case study, you will need to reference information that is provided in the case study. Case studies might contain exhibits and other resources that provide more information about the scenario that is described in the case study. Each question is independent of the other questions in this case study.\u003Cbr\u003EAt the end of this case study, a review screen will appear. This screen allows you to review your answers and to make changes before you move to the next section of the exam. After you begin a new section, you cannot return to this section.\u003Cbr\u003ETo start the case study\u003Cbr\u003ETo display the first question in this case study, click the Next button. Use the buttons in the left pane to explore the content of the case study before you answer the questions. Clicking these buttons displays information such as business requirements, existing environment, and problem statements. If the case study has an All Information tab, note that the information displayed is identical to the information displayed on the subsequent tabs. When you are ready to answer a question, click the Question button to return to the question.\u003Cbr\u003EOverview\u003Cbr\u003ELitware, Inc. is a publishing company that has an online bookstore and several retail bookstores worldwide. Litware also manages an online advertising business for the authors it represents.\u003Cbr\u003EExisting Environment. Fabric Environment\u003Cbr\u003ELitware has a Fabric workspace named Workspace1. High concurrency is enabled for Workspace1.\u003Cbr\u003EThe company has a data engineering team that uses Python for data processing.\u003Cbr\u003EExisting Environment. Data Processing\u003Cbr\u003EThe retail bookstores send sales data at the end of each business day, while the online bookstore constantly provides logs and sales data to a central enterprise resource planning (ERP) system.\u003Cbr\u003ELitware implements a medallion architecture by using the following three layers: bronze, silver, and gold. The sales data is ingested from the ERP system as Parquet files that land in the Files folder in a lakehouse. Notebooks are used to transform the files in a Delta table for the bronze and silver layers. The gold layer is in a warehouse that has V-Order disabled.\u003Cbr\u003ELitware has image files of book covers in Azure Blob Storage. The files are loaded into the Files folder.\u003Cbr\u003EExisting Environment. Sales Data\u003Cbr\u003EMonth-end sales data is processed on the first calendar day of each month. Data that is older than one month never changes.\u003Cbr\u003EIn the source system, the sales data refreshes every six hours starting at midnight each day.\u003Cbr\u003EThe sales data is captured in a Dataflow Gen1 dataflow. When the dataflow runs, new and historical data is captured. The dataflow captures the following fields of the source:\u003Cbr\u003EA table named AuthorSales stores the sales data that relates to each author. The table contains a column named AuthorEmail. Authors authenticate to a guest Fabric tenant by using their email address.\u003Cbr\u003EExisting Environment. Security Groups\u003Cbr\u003ELitware has the following security groups:\u003Cbr\u003EExisting Environment. Performance Issues\u003Cbr\u003EBusiness users perform ad-hoc queries against the warehouse. The business users indicate that reports against the warehouse sometimes run for two hours and fail to load as expected. Upon further investigation, the data engineering team receives the following error message when the reports fail to load: \u0022The SQL query failed while running.\u0022 The data engineering team wants to debug the issue and find queries that cause more than one failure.\u003Cbr\u003EWhen the authors have new book releases, there is often an increase in sales activity. This increase slows the data ingestion process.\u003Cbr\u003EThe company\u0027s sales team reports that during the last month, the sales data has NOT been up-to-date when they arrive at work in the morning.\u003Cbr\u003ERequirements. Planned Changes\u003Cbr\u003ELitware recently signed a contract to receive book reviews. The provider of the reviews exposes the data in Amazon Simple Storage Service (Amazon S3) buckets.\u003Cbr\u003ELitware plans to manage Search Engine Optimization (SEO) for the authors. The SEO data will be streamed from a REST API.\u003Cbr\u003ERequirements. Version Control\u003Cbr\u003ELitware plans to implement a version control solution in Fabric that will use GitHub integration and follow the principle of least privilege.\u003Cbr\u003ERequirements. Governance Requirements\u003Cbr\u003ETo control data platform costs, the data platform must use only Fabric services and items. Additional Azure resources must NOT be provisioned.\u003Cbr\u003ERequirements. Data Requirements\u003Cbr\u003ELitware identifies the following data requirements:",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 80 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-80-discussion-p1148159.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 80,
    "QuestionText": "You have a Fabric workspace that contains an eventstream named EventStream1. EventStream1 outputs events to a table in a lakehouse.\u003Cbr\u003EYou need to remove files that are older than seven days and are no longer in use.\u003Cbr\u003EWhich command should you run?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E VACUUM",
      "\u003Cstrong\u003EB.\u003C/strong\u003E COMPUTE",
      "\u003Cstrong\u003EC.\u003C/strong\u003E OPTIMIZE",
      "\u003Cstrong\u003ED.\u003C/strong\u003E CLONE"
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "VACUUM is used to clean up storage by removing files no longer in use by a Delta table. It removes old and unreferenced files from Delta tables. For example, to remove files older than 7 days:\u003Cbr\u003EVACUUM delta.\u0060/path_to_table\u0060 RETAIN 7 HOURS;",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 82 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-82-discussion-p1152561.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 82,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou have an Azure Event Hubs data source that contains weather data.\u003Cbr\u003EYou ingest the data from the data source by using an eventstream named Eventstream1. Eventstream1 uses a lakehouse as the destination.\u003Cbr\u003EYou need to batch ingest only rows from the data source where the City attribute has a value of Kansas. The filter must be added before the destination. The solution must minimize development effort.\u003Cbr\u003EWhat should you use for the data processor and filtering? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/7195db07dd9f4fd9942cfc67251226df_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/7195db07dd9f4fd9942cfc67251226df_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/7195db07dd9f4fd9942cfc67251226df_question_1.jpg"
    ],
    "AnswerImages": [
      "images/7195db07dd9f4fd9942cfc67251226df_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 83 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-83-discussion-p1300555.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 83,
    "QuestionText": "You have a Fabric tenant that is linked to a Microsoft Entra tenant. The Microsoft [intra tenant contains a user named User1 and two groups named Group! and Groups.\u003Cbr\u003EThe Fabric tenant contains the workspaces shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/672c7f863d994fc29dd7f5f992ab2f98_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to meet the following access requirements:\u003Cbr\u003E* User1 must have read access to the following:\u003Cbr\u003E* The operations department reports\u003Cbr\u003E* The HR department warehouse and reports\u003Cbr\u003E* The legal department warehouse and reports\u003Cbr\u003E* User1 must be able to create new items in Workspace\u003Cbr\u003E* Group1 must have access to the finance department warehouse and reports.\u003Cbr\u003E* Group1 must be able to add new users to the finance department workspace.\u003Cbr\u003E* Group2 must have access to only the HR warehouse and the legal warehouse.\u003Cbr\u003EThe solution must follow the principle of least privilege.\u003Cbr\u003EWhat should you do? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/672c7f863d994fc29dd7f5f992ab2f98_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/672c7f863d994fc29dd7f5f992ab2f98_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/672c7f863d994fc29dd7f5f992ab2f98_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/672c7f863d994fc29dd7f5f992ab2f98_question_1.jpg",
      "images/672c7f863d994fc29dd7f5f992ab2f98_question_2.jpg"
    ],
    "AnswerImages": [
      "images/672c7f863d994fc29dd7f5f992ab2f98_answer_1.jpg",
      "images/672c7f863d994fc29dd7f5f992ab2f98_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 85 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-85-discussion-p1146995.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 85,
    "QuestionText": "You have an Azure SQL database named DB1.\u003Cbr\u003EIn a Fabric workspace, you deploy an eventstream named EventStreamDBI to stream record changes from DB1 into a lakehouse.\u003Cbr\u003EYou discover that events are NOT being propagated to EventStreamDBI.\u003Cbr\u003EYou need to ensure that the events are propagated to EventStreamDBI.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Enable change data capture (CDC) for DB1.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Create a read-only replica of DB1.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Create an Azure Stream Analytics job.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Enable Extended Events for DB1."
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 86 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-86-discussion-p1168516.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 86,
    "QuestionText": "Your company has three newly created data engineering teams named Team1, Team2, and Team3 that plan to use Fabric. The teams have the following personas:\u003Cbr\u003E* Team1 consists of members who currently use Microsoft Power BI. The team wants to transform data by using by a low-code approach.\u003Cbr\u003E* Team2 consists of members that have a background in Python programming. The team wants to use PySpark code to transform data.\u003Cbr\u003E* Team3 consists of members who currently use Azure Data Factory. The team wants to move data between source and sink environments by using the least amount of effort.\u003Cbr\u003EYou need to recommend tools for the teams based on their current personas.\u003Cbr\u003EWhat should you recommend for each team? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/deb2ee86566945c79cccb38c50b7a07c_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/deb2ee86566945c79cccb38c50b7a07c_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/deb2ee86566945c79cccb38c50b7a07c_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/deb2ee86566945c79cccb38c50b7a07c_question_1.jpg"
    ],
    "AnswerImages": [
      "images/deb2ee86566945c79cccb38c50b7a07c_answer_1.jpg",
      "images/deb2ee86566945c79cccb38c50b7a07c_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 87 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-87-discussion-p1137645.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 87,
    "QuestionText": "You have a Fabric warehouse named DW1 that contains a Type 2 slowly changing dimension (SCD) dimension table named DimCustomer. DimCustomer contains 100 columns and 20 million rows. The columns are of various data types, including int, varchar, date, and varbinary.\u003Cbr\u003EYou need to identify incoming changes to the table and update the records when there is a change. The solution must minimize resource consumption.\u003Cbr\u003EWhat should you use to identify changes to attributes?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E a direct attributes comparison for the attributes in the source table.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E a hash function to compare the attributes in the DimCustomer table.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E a direct attributes comparison across the attributes in the DimCustomer table.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E a hash function to compare the attributes in the source table."
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 88 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-88-discussion-p1151834.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 88,
    "QuestionText": "You have a Fabric workspace that contains a lakehouse named Lakehousel.\u003Cbr\u003EYou plan to create a data pipeline named Pipeline! to ingest data into Lakehousel. You will use a parameter named paraml to pass an external value into Pipeline1!. The paraml parameter has a data type of int You need to ensure that the pipeline expression returns param1 as an int value.\u003Cbr\u003EHow should you specify the parameter value?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E \u0022@{pipeline().parameters.paraml}-",
      "\u003Cstrong\u003EB.\u003C/strong\u003E \u0022@pipeline(). parameters. paraml\u0022",
      "\u003Cstrong\u003EC.\u003C/strong\u003E \u0022@{pipeline().parameters.paraml}\u0022",
      "\u003Cstrong\u003ED.\u003C/strong\u003E \u0022@{pipeline().parameters.[paraml]}\u0022"
    ],
    "SuggestedAnswer": "C",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 90 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-90-discussion-p1154860.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 90,
    "QuestionText": "You have a Fabric workspace that contains a warehouse named Warehouse!. Warehousel contains a table named DimCustomers. DimCustomers contains the following columns:\u003Cbr\u003E* CustomerName\u003Cbr\u003E* CustomerlD\u003Cbr\u003E* BirthDate\u003Cbr\u003E* Email\u003Cbr\u003EYou need to configure security to meet the following requirements:\u003Cbr\u003E* BirthDate in DimCustomer must be masked and display 1900-01-01.\u003Cbr\u003E* Email in DimCustomer must be masked and display only the first leading character and the last five characters.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area. NOTE:\u003Cbr\u003EEach correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/f01919d80c3b44b79f48cdc6540aa3bd_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/f01919d80c3b44b79f48cdc6540aa3bd_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/f01919d80c3b44b79f48cdc6540aa3bd_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/f01919d80c3b44b79f48cdc6540aa3bd_question_1.jpg"
    ],
    "AnswerImages": [
      "images/f01919d80c3b44b79f48cdc6540aa3bd_answer_1.jpg",
      "images/f01919d80c3b44b79f48cdc6540aa3bd_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 94 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-94-discussion-p1162406.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 94,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou have a Fabric workspace that contains two lakehouses named Lakehouse1 and Lakehouse2. Lakehouse1 contains staging data in a Delta table named Orderlines. Lakehouse2 contains a Type 2 slowly changing dimension (SCD) dimension table named Dim_Customer.\u003Cbr\u003EYou need to build a query that will combine data from Orderlines and Dim_Customer to create a new fact table named Fact_Orders. The new table must meet the following requirements:\u003Cbr\u003EEnable the analysis of customer orders based on historical attributes.\u003Cbr\u003EEnable the analysis of customer orders based on the current attributes.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/c726d818f5a34130ad59e29961f356fd_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/c726d818f5a34130ad59e29961f356fd_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/c726d818f5a34130ad59e29961f356fd_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/c726d818f5a34130ad59e29961f356fd_question_1.jpg"
    ],
    "AnswerImages": [
      "images/c726d818f5a34130ad59e29961f356fd_answer_1.jpg",
      "images/c726d818f5a34130ad59e29961f356fd_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 95 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-95-discussion-p1160277.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 95,
    "QuestionText": "You need to recommend a solution to resolve the MAR1 connectivity issues. The solution must minimize development effort. What should you recommend?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Configure retries for the Copy data activity.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Configure Fault tolerance for the Copy data activity.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Add a ForEach activity to the data pipeline.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Call a notebook from the data pipeline."
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 98 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-98-discussion-p1185019.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 98,
    "QuestionText": "You need to ensure that the data engineers are notified if any step in populating the lakehouses fails. The solution must meet the technical requirements and minimize development effort.\u003Cbr\u003EWhat should you use? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/8271fcf10d2c42758fd29656b52ee0bb_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/8271fcf10d2c42758fd29656b52ee0bb_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/8271fcf10d2c42758fd29656b52ee0bb_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/8271fcf10d2c42758fd29656b52ee0bb_question_1.jpg"
    ],
    "AnswerImages": [
      "images/8271fcf10d2c42758fd29656b52ee0bb_answer_1.jpg",
      "images/8271fcf10d2c42758fd29656b52ee0bb_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 98 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-98-discussion-p1161198.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 98,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou have a Fabric workspace named Workspace1_DEV that contains the following items:\u003Cbr\u003E10 reports\u003Cbr\u003EFour notebooks\u003Cbr\u003EThree lakehouses\u003Cbr\u003ETwo data pipelines\u003Cbr\u003ETwo Dataflow Gen1 dataflows\u003Cbr\u003EThree Dataflow Gen2 dataflows\u003Cbr\u003EFive semantic models that each has a scheduled refresh policy\u003Cbr\u003EYou create a deployment pipeline named Pipeline1 to move items from Workspace1_DEV to a new workspace named Workspace1_TEST.\u003Cbr\u003EYou deploy all the items from Workspace1_DEV to Workspace1_TEST.\u003Cbr\u003EFor each of the following statements, select Yes if the statement is true. Otherwise, select No.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/12d6ec77d6c4487988b98a8034c3ea1c_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/12d6ec77d6c4487988b98a8034c3ea1c_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/12d6ec77d6c4487988b98a8034c3ea1c_question_1.jpg"
    ],
    "AnswerImages": [
      "images/12d6ec77d6c4487988b98a8034c3ea1c_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 98 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-98-discussion-p1137728.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 98,
    "QuestionText": "You have a Fabric workspace named Workspace1 that contains a lakehouse named Lakehouse1. Lakehouse1 contains the following tables:\u003Cbr\u003EOrders\u003Cbr\u003ECustomer\u003Cbr\u003EEmployee\u003Cbr\u003EThe Employee table contains Personally Identifiable Information (PII).\u003Cbr\u003EA data engineer is building a workflow that requires writing data to the Customer table, however, the user does NOT have the elevated permissions required to view the contents of the Employee table.\u003Cbr\u003EYou need to ensure that the data engineer can write data to the Customer table without reading data from the Employee table.\u003Cbr\u003EWhich three actions should you perform? Each correct answer presents part of the solution.\u003Cbr\u003ENOTE: Each correct selection is worth one point.",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Share Lakehouse1 with the data engineer.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Assign the data engineer the Contributor role for Workspace2.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Assign the data engineer the Viewer role for Workspace2.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Assign the data engineer the Contributor role for Workspace1.",
      "\u003Cstrong\u003EE.\u003C/strong\u003E Migrate the Employee table from Lakehouse1 to Lakehouse2.",
      "\u003Cstrong\u003EF.\u003C/strong\u003E Create a new workspace named Workspace2 that contains a new lakehouse named Lakehouse2.",
      "\u003Cstrong\u003EG.\u003C/strong\u003E Assign the data engineer the Viewer role for Workspace1."
    ],
    "SuggestedAnswer": "A,D,E",
    "ExplanationHtml": "To meet the requirements of ensuring that the data engineer can write data to the Customer table without reading data from the Employee table (which contains Personally Identifiable Information, or PII), you can implement the following steps:\u003Cbr\u003EShare Lakehouse1 with the data engineer.\u003Cbr\u003EBy sharing Lakehouse1 with the data engineer, you provide the necessary access to the data within the lakehouse. However, this access should be controlled through roles and permissions, which will allow writing to the Customer table but prevent reading from the Employee table.\u003Cbr\u003EAssign the data engineer the Contributor role for Workspace1.\u003Cbr\u003EAssigning the Contributor role for Workspace1 grants the data engineer the ability to perform actions such as writing to tables (e.g., the Customer table) within the workspace. This role typically allows users to modify and manage data without necessarily granting them access to view all data (e.g., PII data in the Employee table).\u003Cbr\u003EMigrate the Employee table from Lakehouse1 to Lakehouse2.\u003Cbr\u003ETo prevent the data engineer from accessing the Employee table (which contains PII), you can migrate the Employee table to a separate lakehouse (Lakehouse2) or workspace (Workspace2). This separation of sensitive data ensures that the data engineer\u0027s access is restricted to the Customer table in Lakehouse1, while the Employee table can be managed separately and protected under different access controls.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 101 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-101-discussion-p1157662.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 101,
    "QuestionText": "You have a Fabric F32 capacity that contains a workspace. The workspace contains a warehouse named DW1 that is modelled by using MD5 hash surrogate keys.\u003Cbr\u003EDW1 contains a single fact table that has grown from 200 million rows to 500 million rows during the past year.\u003Cbr\u003EYou have Microsoft Power BI reports that are based on Direct Lake. The reports show year-over-year values.\u003Cbr\u003EUsers report that the performance of some of the reports has degraded over time and some visuals show errors.\u003Cbr\u003EYou need to resolve the performance issues. The solution must meet the following requirements:\u003Cbr\u003EProvide the best query performance.\u003Cbr\u003EMinimize operational costs.\u003Cbr\u003EWhich should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Change the MD5 hash to SHA256.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Increase the capacity.C Enable V-Order",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Modify the surrogate keys to use a different data type.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Create views."
    ],
    "SuggestedAnswer": "C",
    "ExplanationHtml": "In this case, the key issue causing performance degradation likely stems from the use of MD5 hash surrogate keys. MD5 hashes are 128-bit values, which can be inefficient for large datasets like the 500 million rows in your fact table. Using a more efficient data type for surrogate keys (such as integer or bigint) would reduce the storage and processing overhead, leading to better query performance. This approach will improve performance while minimizing operational costs because it reduces the complexity of querying and indexing, as smaller data types are generally faster and more efficient to process.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 101 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-101-discussion-p1153334.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 101,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou have a Fabric workspace.\u003Cbr\u003EYou are debugging a statement and discover the following issues:\u003Cbr\u003ESometimes, the statement fails to return all the expected rows.\u003Cbr\u003EThe PurchaseDate output column is NOT in the expected format of mmm dd, yy.\u003Cbr\u003EYou need to resolve the issues. The solution must ensure that the data types of the results are retained. The results can contain blank cells.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/86b2f134edf04f73b1a3bab6b01105ef_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/86b2f134edf04f73b1a3bab6b01105ef_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/86b2f134edf04f73b1a3bab6b01105ef_question_1.jpg"
    ],
    "AnswerImages": [
      "images/86b2f134edf04f73b1a3bab6b01105ef_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 105 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-105-discussion-p1156694.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 105,
    "QuestionText": "You have a Fabric workspace that contains a warehouse named Warehouse1. Warehouse! contains a table named Customer. Customer contains the following data.\u003Cbr\u003E\u003Cimg src=\u0022images/0f4ac9d2aea34c5fa745e928fe86817c_question_1.jpg\u0022\u003E\u003Cbr\u003EYou have an internal Microsoft Entra user named User1 that has an email address of \u003Ca href=\u0022/cdn-cgi/l/email-protection\u0022 class=\u0022__cf_email__\u0022 data-cfemail=\u002226535543541766454948524955490845494b\u0022\u003E[email\u0026nbsp;protected]\u003C/a\u003E.\u003Cbr\u003EYou need to provide User1 with access to the Customer table. The solution must prevent User1 from accessing the CreditCard column.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/0f4ac9d2aea34c5fa745e928fe86817c_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/0f4ac9d2aea34c5fa745e928fe86817c_answer_1.jpg\u0022\u003E",
    "QuestionImages": [
      "images/0f4ac9d2aea34c5fa745e928fe86817c_question_1.jpg",
      "images/0f4ac9d2aea34c5fa745e928fe86817c_question_2.jpg"
    ],
    "AnswerImages": [
      "images/0f4ac9d2aea34c5fa745e928fe86817c_answer_1.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 3 Question 137 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-3-question-137-discussion-p1318959.html",
    "ExamCode": "DP-700",
    "Topic": 3,
    "QuestionNumber": 137,
    "QuestionText": "You have a Fabric workspace named Workspace1 that contains three notebooks named notebook_01, notebook_02, and notebook_03.\u003Cbr\u003EYou are building a new notebook in Workspace1 that will contain the following Directed Acyclic Graph (DAG) definition.\u003Cbr\u003E\u003Cimg src=\u0022images/2410675e7c8344c1b6f5b7d6bcf01ceb_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to modify the DAG definition to meet the following requirements:\u003Cbr\u003E* Ensure that notebook.01 and notebook_02 run in parallel.\u003Cbr\u003E* Ensure that notebook_02 only runs after the execution of notebook_03 is complete.\u003Cbr\u003EHow should you modify the DAG definition?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Create a second DAG definition. Move notebook_03 and notebook_02 to the new DAG definition",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Create two stages in the DAG definition. Add notebook_03 to the first stage. Add notebook_01 and notebook_02 to the second stage.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Move the declaration of notebook 03 to the top of the DAG definition. Add a new stage that contains notebook 01 and notebook 02.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Move the notebook_03 declaration to the top of the DAG definition. Add a concurrency to notebook_02 and notebook_01."
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "",
    "QuestionImages": [
      "images/2410675e7c8344c1b6f5b7d6bcf01ceb_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 4 Question 1 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-4-question-1-discussion-p1133287.html",
    "ExamCode": "DP-700",
    "Topic": 4,
    "QuestionNumber": 1,
    "QuestionText": "You have a Fabric workspace that contains a data pipeline named Pipeline! as shown in the exhibit.\u003Cbr\u003E\u003Cimg src=\u0022images/95120cf811ed4b24b675c67984f4f5ad_question_1.jpg\u0022\u003E",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Execute procedure1 will run first, and then Copy_kdi will run.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Both activities will run simultaneously.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Copy.kdi will run first, and then Execute procedurel will run.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Copy.kdi will run and Execute procedurel will be skipped.",
      "\u003Cstrong\u003EE.\u003C/strong\u003E Execute procedurel will run and Copy_kdi will be skipped.",
      "\u003Cstrong\u003EF.\u003C/strong\u003E Both activities will be skipped."
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "",
    "QuestionImages": [
      "images/95120cf811ed4b24b675c67984f4f5ad_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 4 Question 21 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-4-question-21-discussion-p1168126.html",
    "ExamCode": "DP-700",
    "Topic": 4,
    "QuestionNumber": 21,
    "QuestionText": "You have a Fabric workspace that contains a lakehouse named Lakehouse1.\u003Cbr\u003EIn an external data source, you have data files that are 500 GB each. A new file is added every day.\u003Cbr\u003EYou need to ingest the data into Lakehouse1 without applying any transformations. The solution must meet the following requirements Trigger the process when a new file is added.\u003Cbr\u003EProvide the highest throughput.\u003Cbr\u003EWhich type of item should you use to ingest the data?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Event stream",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Dataflow Gen2",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Streaming dataset",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Data pipeline"
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "To ingest large files (500 GB each) from an external data source into Lakehouse1 with high throughput and to trigger the process when a new file is added, an Eventstream is the best solution.\u003Cbr\u003EAn Eventstream in Fabric is designed for handling real-time data streams and can efficiently ingest large files as soon as they are added to an external source. It is optimized for high throughput and can be configured to trigger upon detecting new files, allowing for fast and continuous ingestion of data with minimal delay.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 4 Question 33 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-4-question-33-discussion-p1111494.html",
    "ExamCode": "DP-700",
    "Topic": 4,
    "QuestionNumber": 33,
    "QuestionText": "Your company has a sales department that uses two Fabric workspaces named Workspace1 and Workspace2.\u003Cbr\u003EThe company decides to implement a domain strategy to organize the workspaces.\u003Cbr\u003EYou need to ensure that a user can perform the following tasks:\u003Cbr\u003ECreate a new domain for the sales department.\u003Cbr\u003ECreate two subdomains: one for the east region and one for the west region.\u003Cbr\u003EAssign Workspace1 to the east region subdomain.\u003Cbr\u003EAssign Workspace2 to the west region subdomain.\u003Cbr\u003EThe solution must follow the principle of least privilege.\u003Cbr\u003EWhich role should you assign to the user?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E workspace Admin",
      "\u003Cstrong\u003EB.\u003C/strong\u003E domain admin",
      "\u003Cstrong\u003EC.\u003C/strong\u003E domain contributor",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Fabric admin"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "To implement a domain strategy and manage subdomains within Fabric, the domain admin role is the appropriate role for the user. A domain admin has the permissions necessary to:\u003Cbr\u003ECreate a new domain (for the sales department).\u003Cbr\u003ECreate subdomains (for the east and west regions).\u003Cbr\u003EAssign workspaces (such as Workspace1 and Workspace2) to the appropriate subdomains.\u003Cbr\u003EThe domain admin role allows for managing the structure and organization of workspaces in the context of domains and subdomains while maintaining the principle of least privilege by limiting the user\u0027s access to managing the domain structure specifically.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 4 Question 35 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-4-question-35-discussion-p1318956.html",
    "ExamCode": "DP-700",
    "Topic": 4,
    "QuestionNumber": 35,
    "QuestionText": "You need to ensure that the data engineers are notified if any step in populating the lakehouses fails. The solution must meet the technical requirements and minimize development effort.\u003Cbr\u003EWhat should you use? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/8869706822044954a7ecd88e7824d849_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/8869706822044954a7ecd88e7824d849_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/8869706822044954a7ecd88e7824d849_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/8869706822044954a7ecd88e7824d849_question_1.jpg"
    ],
    "AnswerImages": [
      "images/8869706822044954a7ecd88e7824d849_answer_1.jpg",
      "images/8869706822044954a7ecd88e7824d849_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 4 Question 85 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-4-question-85-discussion-p1144925.html",
    "ExamCode": "DP-700",
    "Topic": 4,
    "QuestionNumber": 85,
    "QuestionText": "You have a Fabric workspace that contains a semantic model named Modell. You need to monitor the refresh history of Model 1 and visualize the refresh history in a chart. What should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E the refresh history from the settings of Model1.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E a Dataflow Gen2 dataflow",
      "\u003Cstrong\u003EC.\u003C/strong\u003E a notebook",
      "\u003Cstrong\u003ED.\u003C/strong\u003E a data pipeline"
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 4 Question 86 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-4-question-86-discussion-p1159177.html",
    "ExamCode": "DP-700",
    "Topic": 4,
    "QuestionNumber": 86,
    "QuestionText": "You need to ensure that WorkspaceA can be configured for source control. Which two actions should you perform?\u003Cbr\u003EEach correct answer presents part of the solution. NOTE: Each correct selection is worth one point.",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E From Tenant setting, set Users can sync workspace items with GitHub repositories to Enabled",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Assign WorkspaceA to Capl.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E From Tenant setting, set Users can synchronize workspace items with their Git repositories to Enabled",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Configure WorkspaceA to use a Premium Per User (PPU) license"
    ],
    "SuggestedAnswer": "B,C",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 4 Question 88 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-4-question-88-discussion-p1159260.html",
    "ExamCode": "DP-700",
    "Topic": 4,
    "QuestionNumber": 88,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou have a Fabric workspace that contains a warehouse named DW1. DW1 contains the following tables and columns.\u003Cbr\u003E\u003Cimg src=\u0022images/69502ceea23a4ce1a73beccbef462406_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to create an output that presents the summarized values of all the order quantities by year and product. The results must include a summary of the order quantities at the year level for all the products.\u003Cbr\u003EHow should you complete the code? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/69502ceea23a4ce1a73beccbef462406_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/69502ceea23a4ce1a73beccbef462406_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/69502ceea23a4ce1a73beccbef462406_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/69502ceea23a4ce1a73beccbef462406_question_1.jpg",
      "images/69502ceea23a4ce1a73beccbef462406_question_2.jpg"
    ],
    "AnswerImages": [
      "images/69502ceea23a4ce1a73beccbef462406_answer_1.jpg",
      "images/69502ceea23a4ce1a73beccbef462406_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 4 Question 94 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-4-question-94-discussion-p1159283.html",
    "ExamCode": "DP-700",
    "Topic": 4,
    "QuestionNumber": 94,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou need to troubleshoot the ad-hoc query issue.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/dcd2bd564b9144bd891eecb41dfd6a1a_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/dcd2bd564b9144bd891eecb41dfd6a1a_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003EA screenshot of a computer Description automatically generated\u003Cbr\u003E\u003Cimg src=\u0022images/dcd2bd564b9144bd891eecb41dfd6a1a_answer_2.jpg\u0022\u003E\u003Cbr\u003ESELECT last_run_start_time, last_run_command: These fields will help identify the execution details of the long-running queries.\u003Cbr\u003EFROM queryinsights.long_running_queries: The correct solution is to check the long-running queries using the queryinsights.long_running_queries view, which provides insights into queries that take longer than expected to execute.\u003Cbr\u003EWHERE last_run_total_elapsed_time_ms \u0026gt; 7200000: This condition filters queries that took more than 2 hours to complete (7200000 milliseconds), which is relevant to the issue described.\u003Cbr\u003EAND number_of_failed_runs \u0026gt; 1: This condition is key for identifying queries that have failed more than once, helping to isolate the problematic queries that cause failures and need attention.",
    "QuestionImages": [
      "images/dcd2bd564b9144bd891eecb41dfd6a1a_question_1.jpg"
    ],
    "AnswerImages": [
      "images/dcd2bd564b9144bd891eecb41dfd6a1a_answer_1.jpg",
      "images/dcd2bd564b9144bd891eecb41dfd6a1a_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 4 Question 116 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-4-question-116-discussion-p1319394.html",
    "ExamCode": "DP-700",
    "Topic": 4,
    "QuestionNumber": 116,
    "QuestionText": "You have a Fabric workspace that contains an eventhouse named Eventhouse1.\u003Cbr\u003EIn Eventhouse1, you plan to create a table named DeviceStreamData in a KQL database. The table will contain data based on the following sample.\u003Cbr\u003E\u003Cimg src=\u0022images/747f3a6b6153464cbf3f99a627d308e6_question_1.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/747f3a6b6153464cbf3f99a627d308e6_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/747f3a6b6153464cbf3f99a627d308e6_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/747f3a6b6153464cbf3f99a627d308e6_question_1.jpg"
    ],
    "AnswerImages": [
      "images/747f3a6b6153464cbf3f99a627d308e6_answer_1.jpg",
      "images/747f3a6b6153464cbf3f99a627d308e6_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 5 Question 5 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-5-question-5-discussion-p1159210.html",
    "ExamCode": "DP-700",
    "Topic": 5,
    "QuestionNumber": 5,
    "QuestionText": "HOTSPOT\u003Cbr\u003EYou have a Fabric workspace that contains a warehouse named Warehouse1. Warehouse1 contains the following tables and columns.\u003Cbr\u003E\u003Cimg src=\u0022images/5628941fe67c4f08a64125b76e576fe4_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to denormalize the tables and include the ContractType and StartDate columns in the Employee table. The solution must meet the following requirements:\u003Cbr\u003EEnsure that the StartDate column is of the date data type.\u003Cbr\u003EEnsure that all the rows from the Employee table are preserved and include any matching rows from the Contract table.\u003Cbr\u003EEnsure that the result set displays the total number of employees per contract type for all the contract types that have more than two employees.\u003Cbr\u003EHow should you complete the statement? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/5628941fe67c4f08a64125b76e576fe4_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/5628941fe67c4f08a64125b76e576fe4_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/5628941fe67c4f08a64125b76e576fe4_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/5628941fe67c4f08a64125b76e576fe4_question_1.jpg",
      "images/5628941fe67c4f08a64125b76e576fe4_question_2.jpg"
    ],
    "AnswerImages": [
      "images/5628941fe67c4f08a64125b76e576fe4_answer_1.jpg",
      "images/5628941fe67c4f08a64125b76e576fe4_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 5 Question 14 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-5-question-14-discussion-p1120784.html",
    "ExamCode": "DP-700",
    "Topic": 5,
    "QuestionNumber": 14,
    "QuestionText": "You have a Fabric workspace named Workspace1 that contains a warehouse named Warehouse1.\u003Cbr\u003EYou plan to deploy Warehouse1 to a new workspace named Workspace2.\u003Cbr\u003EAs part of the deployment process, you need to verify whether Warehouse1 contains invalid references. The solution must minimize development effort.\u003Cbr\u003EWhat should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E a database project",
      "\u003Cstrong\u003EB.\u003C/strong\u003E a deployment pipeline",
      "\u003Cstrong\u003EC.\u003C/strong\u003E a Python script",
      "\u003Cstrong\u003ED.\u003C/strong\u003E a T-SQL script"
    ],
    "SuggestedAnswer": "C",
    "ExplanationHtml": "A deployment pipeline in Fabric allows you to deploy assets like warehouses, datasets, and reports between different workspaces (such as from Workspace1 to Workspace2). One of the key features of a deployment pipeline is the ability to check for invalid references before deployment. This can help identify issues with assets, such as broken links or dependencies, ensuring the deployment is successful without introducing errors. This is the most efficient way to verify references and manage the deployment with minimal development effort.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 5 Question 18 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-5-question-18-discussion-p1199191.html",
    "ExamCode": "DP-700",
    "Topic": 5,
    "QuestionNumber": 18,
    "QuestionText": "You need to recommend a Fabric streaming solution that will use the sources shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/aa1d47d185e444cc93fce3073d8c2ddb_question_1.jpg\u0022\u003E\u003Cbr\u003EThe solution must minimize development effort.\u003Cbr\u003EWhat should you include in the recommendation for each source? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/aa1d47d185e444cc93fce3073d8c2ddb_question_2.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/aa1d47d185e444cc93fce3073d8c2ddb_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/aa1d47d185e444cc93fce3073d8c2ddb_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/aa1d47d185e444cc93fce3073d8c2ddb_question_1.jpg",
      "images/aa1d47d185e444cc93fce3073d8c2ddb_question_2.jpg"
    ],
    "AnswerImages": [
      "images/aa1d47d185e444cc93fce3073d8c2ddb_answer_1.jpg",
      "images/aa1d47d185e444cc93fce3073d8c2ddb_answer_2.jpg"
    ],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 5 Question 41 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-5-question-41-discussion-p1167053.html",
    "ExamCode": "DP-700",
    "Topic": 5,
    "QuestionNumber": 41,
    "QuestionText": "You have a Fabric notebook named Notebook1 that has been executing successfully for the last week.\u003Cbr\u003EDuring the last run, Notebook1executed nine jobs.\u003Cbr\u003EYou need to view the jobs in a timeline chart.\u003Cbr\u003EWhat should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Real-Time hub",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Monitoring hub",
      "\u003Cstrong\u003EC.\u003C/strong\u003E the job history from the application run",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Spark History Server",
      "\u003Cstrong\u003EE.\u003C/strong\u003E the run series from the details of the application run"
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "The run series from the details of the application run is the most detailed and relevant feature for visualizing job execution in a timeline format, making it the correct choice for this scenario. It provides an intuitive way to analyze job execution patterns and improve the efficiency of the notebook.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 5 Question 44 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-5-question-44-discussion-p1155903.html",
    "ExamCode": "DP-700",
    "Topic": 5,
    "QuestionNumber": 44,
    "QuestionText": "You have a Fabric workspace that contains a semantic model named Model1.\u003Cbr\u003EYou need to dynamically execute and monitor the refresh progress of Model1.\u003Cbr\u003EWhat should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E dynamic management views in Microsoft SQL Server Management Studio",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Monitoring hub",
      "\u003Cstrong\u003EC.\u003C/strong\u003E dynamic management views in Azure Data Studio",
      "\u003Cstrong\u003ED.\u003C/strong\u003E a semantic link in a notebook"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "Semantic models in Microsoft Fabric are part of Power BI datasets and require refreshes to stay updated with the latest data.\u003Cbr\u003EDynamically executing and monitoring the refresh progress requires a tool or approach that integrates with Fabric\u0027s capabilities for semantic models.",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 5 Question 50 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-5-question-50-discussion-p1151370.html",
    "ExamCode": "DP-700",
    "Topic": 5,
    "QuestionNumber": 50,
    "QuestionText": "You have a Fabric workspace that contains an eventhouse and a KQL database named Database1. Database1 has the following:\u003Cbr\u003EA table named Table1\u003Cbr\u003EA table named Table2\u003Cbr\u003EAn update policy named Policy1\u003Cbr\u003EPolicy1 sends data from Table1 to Table2.\u003Cbr\u003EThe following is a sample of the data in Table2.\u003Cbr\u003E\u003Cimg src=\u0022images/9527b9f9b6604d37bfcde13472d28def_question_1.jpg\u0022\u003E\u003Cbr\u003ERecently, the following actions were performed on Table1:\u003Cbr\u003EAn additional element named temperature was added to the StreamData column.\u003Cbr\u003EThe data type of the Timestamp column was changed to date.\u003Cbr\u003EThe data type of the DeviceId column was changed to string.\u003Cbr\u003EYou plan to load additional records to Table2.\u003Cbr\u003EWhich two records will load from Table1 to Table2? Each correct answer presents a complete solution.\u003Cbr\u003ENOTE: Each correct selection is worth one point.",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E \u003Cimg src=\u0022images/9527b9f9b6604d37bfcde13472d28def_option_1.jpg\u0022\u003E",
      "\u003Cstrong\u003EB.\u003C/strong\u003E \u003Cimg src=\u0022images/9527b9f9b6604d37bfcde13472d28def_option_2.jpg\u0022\u003E",
      "\u003Cstrong\u003EC.\u003C/strong\u003E \u003Cimg src=\u0022images/9527b9f9b6604d37bfcde13472d28def_option_3.jpg\u0022\u003E",
      "\u003Cstrong\u003ED.\u003C/strong\u003E \u003Cimg src=\u0022images/9527b9f9b6604d37bfcde13472d28def_option_4.jpg\u0022\u003E"
    ],
    "SuggestedAnswer": "B,D",
    "ExplanationHtml": "Changes to Table1 Structure:\u003Cbr\u003EStreamData column: An additional temperature element was added.\u003Cbr\u003ETimestamp column: Data type changed from datetime to date.\u003Cbr\u003EDeviceId column: Data type changed from guid to string.\u003Cbr\u003EImpact of Changes:\u003Cbr\u003EOnly records that comply with Table2\u0027s structure will load.\u003Cbr\u003ERecords that deviate from Table2\u0027s column data types or structure will be rejected.\u003Cbr\u003ERecord B:\u003Cbr\u003ETimestamp: Matches Table2 (datetime format).\u003Cbr\u003EDeviceId: Matches Table2 (guid format).\u003Cbr\u003EStreamData: Contains only the index and eventid, which matches Table2.\u003Cbr\u003EAccepted because it fully matches Table2\u0027s structure and data types.\u003Cbr\u003ERecord D:\u003Cbr\u003ETimestamp: Matches Table2 (datetime format).\u003Cbr\u003EDeviceId: Matches Table2 (guid format).\u003Cbr\u003EStreamData: Matches Table2\u0027s structure.\u003Cbr\u003EAccepted because it fully matches Table2\u0027s structure and data types.",
    "QuestionImages": [
      "images/9527b9f9b6604d37bfcde13472d28def_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": [
      "images/9527b9f9b6604d37bfcde13472d28def_option_1.jpg",
      "images/9527b9f9b6604d37bfcde13472d28def_option_2.jpg",
      "images/9527b9f9b6604d37bfcde13472d28def_option_3.jpg",
      "images/9527b9f9b6604d37bfcde13472d28def_option_4.jpg"
    ]
  },
  {
    "Title": "Exam DP-700 Topic 5 Question 81 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-5-question-81-discussion-p1319391.html",
    "ExamCode": "DP-700",
    "Topic": 5,
    "QuestionNumber": 81,
    "QuestionText": "You have an Azure subscription that contains a blob storage account named sa1. Sa1 contains two files named Filelxsv and File2.csv.\u003Cbr\u003EYou have a Fabric tenant that contains the items shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/893ceaf4492e49e6bc3bd1c5831924b9_question_1.jpg\u0022\u003E\u003Cbr\u003EYou need to configure Pipeline1 to perform the following actions:\u003Cbr\u003E* At 2 PM each day, process Filel.csv and load the file into flhl.\u003Cbr\u003E* At 5 PM each day. process File2.csv and load the file into flhl.\u003Cbr\u003EThe solution must minimize development effort. What should you use?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E an activator",
      "\u003Cstrong\u003EB.\u003C/strong\u003E a data pipeline trigger",
      "\u003Cstrong\u003EC.\u003C/strong\u003E a job definition",
      "\u003Cstrong\u003ED.\u003C/strong\u003E a data pipeline schedule"
    ],
    "SuggestedAnswer": "D",
    "ExplanationHtml": "",
    "QuestionImages": [
      "images/893ceaf4492e49e6bc3bd1c5831924b9_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 5 Question 90 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-5-question-90-discussion-p1206020.html",
    "ExamCode": "DP-700",
    "Topic": 5,
    "QuestionNumber": 90,
    "QuestionText": "Exhibit.\u003Cbr\u003E\u003Cimg src=\u0022images/2067bb2df3d5459697c04d7b7b59d750_question_1.jpg\u0022\u003E\u003Cbr\u003EYou have a Fabric workspace that contains a write-intensive warehouse named DW1. DW1 stores staging tables that are used to load a dimensional model. The tables are often read once, dropped, and then recreated to process new data.\u003Cbr\u003EYou need to minimize the load time of DW1.\u003Cbr\u003EWhat should you do?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E Disable V-Order.",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Create statistics.",
      "\u003Cstrong\u003EC.\u003C/strong\u003E Enable V-O-der.",
      "\u003Cstrong\u003ED.\u003C/strong\u003E Drop statistics."
    ],
    "SuggestedAnswer": "A",
    "ExplanationHtml": "",
    "QuestionImages": [
      "images/2067bb2df3d5459697c04d7b7b59d750_question_1.jpg"
    ],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 5 Question 93 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-5-question-93-discussion-p1157783.html",
    "ExamCode": "DP-700",
    "Topic": 5,
    "QuestionNumber": 93,
    "QuestionText": "You have an Azure key vault named KeyVaultl that contains secrets.\u003Cbr\u003EYou have a Fabric workspace named Workspace-!. Workspace! contains a notebook named Notebookl that performs the following tasks:\u003Cbr\u003E* Loads stage data to the target tables in a lakehouse\u003Cbr\u003E* Triggers the refresh of a semantic model\u003Cbr\u003EYou plan to add functionality to Notebookl that will use the Fabric API to monitor the semantic model refreshes. You need to retrieve the registered application ID and secret from KeyVaultl to generate the authentication token.\u003Cbr\u003ESolution: You use the following code segment:\u003Cbr\u003EUse notebookutils.credentials.getSecret and specify the key vault URL and key vault secret. Does this meet the goal?",
    "Options": [
      "\u003Cstrong\u003EA.\u003C/strong\u003E No",
      "\u003Cstrong\u003EB.\u003C/strong\u003E Yes"
    ],
    "SuggestedAnswer": "B",
    "ExplanationHtml": "",
    "QuestionImages": [],
    "AnswerImages": [],
    "OptionImages": []
  },
  {
    "Title": "Exam DP-700 Topic 5 Question 124 Discussion",
    "Url": "https://www.freecram.com/discussions/Microsoft/exam-dp-700-topic-5-question-124-discussion-p1319290.html",
    "ExamCode": "DP-700",
    "Topic": 5,
    "QuestionNumber": 124,
    "QuestionText": "You have the development groups shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/dedc59476a724a2492adf0a5ef311181_question_1.jpg\u0022\u003E\u003Cbr\u003EYou have the projects shown in the following table.\u003Cbr\u003E\u003Cimg src=\u0022images/dedc59476a724a2492adf0a5ef311181_question_2.jpg\u0022\u003E\u003Cbr\u003EYou need to recommend which Fabric item to use based on each development group \u0027 s skillset The solution must meet the project requirements and minimize development effort What should you recommend for each group? To answer, select the appropriate options in the answer area.\u003Cbr\u003ENOTE: Each correct selection is worth one point.\u003Cbr\u003E\u003Cimg src=\u0022images/dedc59476a724a2492adf0a5ef311181_question_3.jpg\u0022\u003E",
    "Options": [],
    "SuggestedAnswer": "",
    "ExplanationHtml": "\u003Cimg src=\u0022images/dedc59476a724a2492adf0a5ef311181_answer_1.jpg\u0022\u003E\u003Cbr\u003EExplanation:\u003Cbr\u003E\u003Cimg src=\u0022images/dedc59476a724a2492adf0a5ef311181_answer_2.jpg\u0022\u003E",
    "QuestionImages": [
      "images/dedc59476a724a2492adf0a5ef311181_question_1.jpg",
      "images/dedc59476a724a2492adf0a5ef311181_question_2.jpg",
      "images/dedc59476a724a2492adf0a5ef311181_question_3.jpg"
    ],
    "AnswerImages": [
      "images/dedc59476a724a2492adf0a5ef311181_answer_1.jpg",
      "images/dedc59476a724a2492adf0a5ef311181_answer_2.jpg"
    ],
    "OptionImages": []
  }
];