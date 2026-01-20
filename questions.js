/** ====== RAW QUESTION BANK (from your list) ====== **/
const RAW = [
  // Set 1
  {
    q: "Which statement is TRUE about referential integrity rules?",
    options: [
      { k: "A", t: "Every column must be UNIQUE" },
      { k: "B", t: "A foreign key value must match a referenced primary/unique key value (or be NULL if allowed)" },
      { k: "C", t: "Every table must have a composite key" },
      { k: "D", t: "Every attribute must be atomic" }
    ],
    a: "B"
  },
  {
    q: "Which can be addressed by enforcing a referential integrity constraint?",
    options: [
      { k: "A", t: "All phone numbers must include area code" },
      { k: "B", t: "Certain fields are required before record is accepted" },
      { k: "C", t: "Customer info must exist before anything can be sold to that customer" },
      { k: "D", t: "Order quantity must be numeric (not text)" }
    ],
    a: "C"
  },
  {
    q: "In RDBMS, different classes of relations are created using which technique to prevent modification anomalies?",
    options: [
      { k: "A", t: "Indexing" },
      { k: "B", t: "Normalization" },
      { k: "C", t: "Replication" },
      { k: "D", t: "Fragmentation" }
    ],
    a: "B"
  },
  {
    q: "Which relationship represents a specialization entity?",
    options: [
      { k: "A", t: "EQUI" },
      { k: "B", t: "ISA" },
      { k: "C", t: "JOIN" },
      { k: "D", t: "HAS-A" }
    ],
    a: "B"
  },
  {
    q: "What is the term for the number of attributes in a relationship?",
    options: [
      { k: "A", t: "Cardinality" },
      { k: "B", t: "Degree" },
      { k: "C", t: "Key" },
      { k: "D", t: "Tuple" }
    ],
    a: "B"
  },
  {
    q: "Which join discards non-matched tuples AND automatically joins on same-named attributes?",
    options: [
      { k: "A", t: "Left outer join" },
      { k: "B", t: "Right outer join" },
      { k: "C", t: "Inner join" },
      { k: "D", t: "Natural join" }
    ],
    a: "D"
  },
  {
    q: "Which clause displays UNIQUE values of a column?",
    options: [
      { k: "A", t: "ALL" },
      { k: "B", t: "FROM" },
      { k: "C", t: "DISTINCT" },
      { k: "D", t: "NAME" }
    ],
    a: "C"
  },
  {
    q: "Students(rollno, name, address) has 120 tuples; Enroll(rollno, coursno, coursename) has 8 tuples. No referential integrity assumed. What are the MAX and MIN tuples in Students ⋈ Enroll (natural join)?",
    options: [
      { k: "A", t: "8, 0" },
      { k: "B", t: "120, 8" },
      { k: "C", t: "960, 8" },
      { k: "D", t: "960, 120" }
    ],
    a: "A"
  },
  {
    q: "Statements: S1: A foreign key declaration can always be replaced by an equivalent CHECK constraint in SQL. S2: Given R(a,b,c) with primary key (a,b), this is valid: FOREIGN KEY(a) REFERENCES R. Which is correct?",
    options: [
      { k: "A", t: "S1 TRUE, S2 FALSE" },
      { k: "B", t: "Both TRUE" },
      { k: "C", t: "S1 FALSE, S2 TRUE" },
      { k: "D", t: "Both FALSE" }
    ],
    a: "D"
  },
  {
    q: "In 3NF, an FD X → A violates 3NF when:",
    options: [
      { k: "A", t: "X is a superkey" },
      { k: "B", t: "A is a prime attribute" },
      { k: "C", t: "X is not a superkey and A is not a prime attribute" },
      { k: "D", t: "X is a key" }
    ],
    a: "C"
  },
  {
    q: "Match the following: A. Rollback, B. Atomicity, C. Entity, D. Domain with P. Relationship, Q. Checkpoint, R. Attribute, S. Transaction. Choose the correct set:",
    options: [
      { k: "A", t: "(1) A-S, B-P, C-R, D-Q" },
      { k: "B", t: "(2) A-S, B-Q, C-R, D-P" },
      { k: "C", t: "(3) A-Q, B-P, C-R, D-S" },
      { k: "D", t: "(4) A-Q, B-S, C-P, D-R" }
    ],
    a: "D"
  },

  // Set 2
  {
    q: "The number of attributes in a relation is called:",
    options: [
      { k: "A", t: "Cardinality" },
      { k: "B", t: "Degree" },
      { k: "C", t: "Tuples" },
      { k: "D", t: "Entity" }
    ],
    a: "B"
  },
  {
    q: "If the closure F⁺ is 'exactly the set of FDs that hold on R', how many candidate keys does R have? (No schema/FDs given.)",
    options: [
      { k: "A", t: "3" },
      { k: "B", t: "4" },
      { k: "C", t: "5" },
      { k: "D", t: "Cannot be determined from given information" }
    ],
    a: "D"
  },
  {
    q: "A relation whose primary key is referenced by another relation is called:",
    options: [
      { k: "A", t: "Referential relation" },
      { k: "B", t: "Referencing relation" },
      { k: "C", t: "Referenced relation" },
      { k: "D", t: "Referred relation" }
    ],
    a: "C"
  },
  {
    q: "Values of one type can be converted to another domain using:",
    options: [
      { k: "A", t: "CAST" },
      { k: "B", t: "DROP TYPE" },
      { k: "C", t: "ALTER TYPE" },
      { k: "D", t: "NAME" }
    ],
    a: "A"
  },
  {
    q: "Data modeled as dimension attributes and measure attributes is called:",
    options: [
      { k: "A", t: "Multidimensional data" },
      { k: "B", t: "Single dimensional data" },
      { k: "C", t: "Measured data" },
      { k: "D", t: "Dimensional-only data" }
    ],
    a: "A"
  },
  {
    q: "Viewing a cross-tab with a fixed value of one attribute is:",
    options: [
      { k: "A", t: "Slicing" },
      { k: "B", t: "Dicing" },
      { k: "C", t: "Pivoting" },
      { k: "D", t: "Normalizing" }
    ],
    a: "A"
  },
  {
    q: "A set of possible data values is called:",
    options: [
      { k: "A", t: "Attribute" },
      { k: "B", t: "Degree" },
      { k: "C", t: "Tuple" },
      { k: "D", t: "Domain" }
    ],
    a: "D"
  },
  {
    q: "The function an entity plays in a relationship is called its:",
    options: [
      { k: "A", t: "Participation" },
      { k: "B", t: "Position" },
      { k: "C", t: "Role" },
      { k: "D", t: "Instance" }
    ],
    a: "C"
  },
  {
    q: "Relationship type/condition specified in a relation is called a ____ attribute.",
    options: [
      { k: "A", t: "Descriptive" },
      { k: "B", t: "Derived" },
      { k: "C", t: "Recursive" },
      { k: "D", t: "Relative" }
    ],
    a: "A"
  },
  {
    q: "Establishing limits on allowable property values is an example of:",
    options: [
      { k: "A", t: "Attributes" },
      { k: "B", t: "Data integrity constraints" },
      { k: "C", t: "Method constraints" },
      { k: "D", t: "Referential integrity constraints" }
    ],
    a: "B"
  },
  {
    q: "An entity set without sufficient attributes to form a primary key is a:",
    options: [
      { k: "A", t: "Strong entity set" },
      { k: "B", t: "Variant set" },
      { k: "C", t: "Weak entity set" },
      { k: "D", t: "Variable set" }
    ],
    a: "C"
  },
  {
    q: "A specific record (e.g., one specific album) is called:",
    options: [
      { k: "A", t: "Relation" },
      { k: "B", t: "Instance" },
      { k: "C", t: "Table" },
      { k: "D", t: "Column" }
    ],
    a: "B"
  },
  {
    q: "A constraint requiring an entity belong to no more than one lower-level entity set is:",
    options: [
      { k: "A", t: "Disjointness" },
      { k: "B", t: "Uniqueness" },
      { k: "C", t: "Special" },
      { k: "D", t: "Relational" }
    ],
    a: "A"
  },
  {
    q: "In hash file organization, a unit that can store one or more records is:",
    options: [
      { k: "A", t: "Buckets" },
      { k: "B", t: "Disk pages" },
      { k: "C", t: "Blocks" },
      { k: "D", t: "Nodes" }
    ],
    a: "A"
  },
  {
    q: "If every non-key attribute is fully dependent on the primary key, the relation is in:",
    options: [
      { k: "A", t: "1NF" },
      { k: "B", t: "2NF" },
      { k: "C", t: "3NF" },
      { k: "D", t: "4NF" }
    ],
    a: "B"
  },
  {
    q: "If a non-key attribute depends on part of a composite key, the relation violates:",
    options: [
      { k: "A", t: "1NF" },
      { k: "B", t: "2NF" },
      { k: "C", t: "3NF" },
      { k: "D", t: "BCNF" }
    ],
    a: "B"
  },
  {
    q: "If an attribute of a composite key depends on an attribute of the other composite key, normalization needed is:",
    options: [
      { k: "A", t: "DKNF" },
      { k: "B", t: "BCNF" },
      { k: "C", t: "Fourth normal form" },
      { k: "D", t: "Third normal form" }
    ],
    a: "D"
  },
  {
    q: "Which is a physical storage media?",
    options: [
      { k: "A", t: "Tape storage" },
      { k: "B", t: "Optical storage" },
      { k: "C", t: "Flash memory" },
      { k: "D", t: "All of the mentioned" }
    ],
    a: "D"
  },
  {
    q: "Highest level in the hierarchy of data organization is:",
    options: [
      { k: "A", t: "Data bank" },
      { k: "B", t: "Database" },
      { k: "C", t: "Data file" },
      { k: "D", t: "Data record" }
    ],
    a: "B"
  },
  {
    q: "The DBMS acts as interface between:",
    options: [
      { k: "A", t: "Database application and the database" },
      { k: "B", t: "Data and the database" },
      { k: "C", t: "The user and the database application" },
      { k: "D", t: "Database application and SQL" }
    ],
    a: "A"
  },
  {
    q: "Relational schemas and metadata are stored in:",
    options: [
      { k: "A", t: "Metadata" },
      { k: "B", t: "Catalog" },
      { k: "C", t: "Log" },
      { k: "D", t: "Data dictionary" }
    ],
    a: "B"
  },
  {
    q: "Breadth First Search is used in:",
    options: [
      { k: "A", t: "Binary trees only" },
      { k: "B", t: "Stacks" },
      { k: "C", t: "Graphs" },
      { k: "D", t: "Relational tables" }
    ],
    a: "C"
  },
  {
    q: "Traditional storage organized by customer folders is an example of:",
    options: [
      { k: "A", t: "Hierarchical" },
      { k: "B", t: "Network" },
      { k: "C", t: "Object oriented" },
      { k: "D", t: "Relational" }
    ],
    a: "A"
  },
  {
    q: "Tables in 2NF:",
    options: [
      { k: "A", t: "Eliminate all hidden dependencies" },
      { k: "B", t: "Eliminate all insertion anomalies" },
      { k: "C", t: "Must have a composite key" },
      { k: "D", t: "Have all non-key fields depend on the whole primary key" }
    ],
    a: "D"
  },
  {
    q: "Crash during recovery, no checkpointing: which is correct?",
    options: [
      { k: "A", t: "Same undo and redo list will be used while recovering again" },
      { k: "B", t: "The system cannot recover any further" },
      { k: "C", t: "Already undone/redone transactions will not be recovered again" },
      { k: "D", t: "The database will become inconsistent" }
    ],
    a: "A"
  },
  {
    q: "Spreadsheet file produced is:",
    options: [
      { k: "A", t: "Usable as-is by the DBMS" },
      { k: "B", t: "Always stored on disk in ASCII text format" },
      { k: "C", t: "All of the mentioned" },
      { k: "D", t: "None of the mentioned" }
    ],
    a: "D"
  },
  {
    q: "Relation possessing data about an individual entity is most associated with:",
    options: [
      { k: "A", t: "2NF" },
      { k: "B", t: "3NF" },
      { k: "C", t: "4NF" },
      { k: "D", t: "5NF" }
    ],
    a: "B"
  },
  {
    q: "Which normal form is based on functional dependency AND removes transitive dependency?",
    options: [
      { k: "A", t: "1NF" },
      { k: "B", t: "2NF" },
      { k: "C", t: "3NF" },
      { k: "D", t: "4NF" }
    ],
    a: "C"
  },
  {
    q: "Armstrong’s inference rules refer to:",
    options: [
      { k: "A", t: "Reflexivity, Augmentation, Decomposition" },
      { k: "B", t: "Reflexivity, Augmentation, Transitivity" },
      { k: "C", t: "Augmentation, Transitivity, Reflexivity, Decomposition" },
      { k: "D", t: "Reflexivity, Transitivity, Decomposition" }
    ],
    a: "B"
  },
  {
    q: "A data model is:",
    options: [
      { k: "A", t: "Mathematical model of formulas used in a system" },
      { k: "B", t: "Abstract ideal system transformation" },
      { k: "C", t: "Model produced by extreme programming" },
      { k: "D", t: "Formal way of representing data used/created by a business system" }
    ],
    a: "D"
  },
  {
    q: "Which statement is FALSE about weak entity set?",
    options: [
      { k: "A", t: "Weak entities can be deleted automatically when strong entity is deleted" },
      { k: "B", t: "Weak entity avoids duplication caused by duplicating strong key" },
      { k: "C", t: "Weak entity has no PK unless strong key attributes included" },
      { k: "D", t: "Tuples in a weak entity set are not partitioned by their relationship with the strong entity" }
    ],
    a: "D"
  },
  {
    q: "A view of database that appears to an application program is known as:",
    options: [
      { k: "A", t: "Schema" },
      { k: "B", t: "Subschema" },
      { k: "C", t: "Virtual table" },
      { k: "D", t: "None of these" }
    ],
    a: "B"
  },
  {
    q: "Output of SQL: SELECT * FROM EMPLOYEE E WHERE 2 = (SELECT COUNT(DISTINCT E1.SALARY) FROM EMPLOYEE E1 WHERE E1.SALARY > E.SALARY);",
    options: [
      { k: "A", t: "Second highest salary" },
      { k: "B", t: "Two distinct salaries of employees" },
      { k: "C", t: "Employee(s) with third highest DISTINCT salary" },
      { k: "D", t: "Employee(s) with second highest salary" }
    ],
    a: "C"
  },

  // Set 3 (kept; duplicates will be removed automatically below)
  {
    q: "Normalization ______ data duplication.",
    options: [
      { k: "A", t: "Eliminates" },
      { k: "B", t: "Increases" },
      { k: "C", t: "Encrypts" },
      { k: "D", t: "Randomizes" }
    ],
    a: "A"
  },
  {
    q: "In terms of databases (as in your answer sheet), “consistency” means:",
    options: [
      { k: "A", t: "Same data stored multiple times in the same format" },
      { k: "B", t: "No duplicates exist anywhere" },
      { k: "C", t: "Every transaction is atomic" },
      { k: "D", t: "Only numeric attributes are allowed" }
    ],
    a: "A"
  },
  {
    q: "Why are duplicate tuples not allowed in a relation?",
    options: [
      { k: "A", t: "Relational model is based on set theory" },
      { k: "B", t: "SQL blocks duplicates automatically" },
      { k: "C", t: "Duplicates break indexing" },
      { k: "D", t: "Duplicates violate only 1NF" }
    ],
    a: "A"
  },
  {
    q: "Mapping a binary many-to-many ER relationship creates:",
    options: [
      { k: "A", t: "1 relation" },
      { k: "B", t: "2 relations" },
      { k: "C", t: "3 relations" },
      { k: "D", t: "4 relations" }
    ],
    a: "C"
  },
  {
    q: "Thinking of data, information and knowledge — which is an example of information?",
    options: [
      { k: "A", t: "9" },
      { k: "B", t: "The average men’s shoe size is nine" },
      { k: "C", t: "Men’s shoes exist" },
      { k: "D", t: "Shoes are sold in stores" }
    ],
    a: "B"
  },
  {
    q: "A natural join requires:",
    options: [
      { k: "A", t: "Same number of tuples in both relations" },
      { k: "B", t: "At least one common attribute name (and compatible domains)" },
      { k: "C", t: "Must join only on primary keys" },
      { k: "D", t: "Always produces a Cartesian product with duplicates" }
    ],
    a: "B"
  },
  {
    q: "Constraints you can specify on individual relations include:",
    options: [
      { k: "A", t: "Entity integrity + Key constraints" },
      { k: "B", t: "Referential integrity only" },
      { k: "C", t: "Only semantic constraints" },
      { k: "D", t: "Only transaction constraints" }
    ],
    a: "A"
  },
  {
    q: "Tuples in a relation are not ordered because:",
    options: [
      { k: "A", t: "Relations are sets (set theory)" },
      { k: "B", t: "DBMS cannot store order" },
      { k: "C", t: "1NF forbids ordering" },
      { k: "D", t: "Primary key always sorts rows" }
    ],
    a: "A"
  },
  {
    q: "What is the difference between an entity and attribute?",
    options: [
      { k: "A", t: "Entity is a field; attribute is a table" },
      { k: "B", t: "Attribute is a field/property; entity is a table-like object type" },
      { k: "C", t: "Entity is a row; attribute is a database" },
      { k: "D", t: "No difference" }
    ],
    a: "B"
  },
  {
    q: "Which of the following is true?",
    options: [
      { k: "A", t: "A DBMS separates applications from data" },
      { k: "B", t: "A DBMS removes the need for backups" },
      { k: "C", t: "A DBMS does not allow multiple users" },
      { k: "D", t: "A DBMS cannot enforce constraints" }
    ],
    a: "A"
  },
  {
    q: "The universe constraint (attribute set that uniquely identifies tuples) is a:",
    options: [
      { k: "A", t: "Foreign key" },
      { k: "B", t: "Superkey" },
      { k: "C", t: "Domain" },
      { k: "D", t: "Attribute" }
    ],
    a: "B"
  },
  {
    q: "The relational model’s domain constraint is a:",
    options: [
      { k: "A", t: "Schema-based constraint" },
      { k: "B", t: "State-based constraint" },
      { k: "C", t: "Trigger-based constraint" },
      { k: "D", t: "Query-based constraint" }
    ],
    a: "A"
  },
  {
    q: "Which of the following symbols is not used in a typical ERD?",
    options: [
      { k: "A", t: "Rectangle" },
      { k: "B", t: "Diamond" },
      { k: "C", t: "Oval" },
      { k: "D", t: "Circle" }
    ],
    a: "D"
  },
  {
    q: "A prime attribute means:",
    options: [
      { k: "A", t: "It is a member of some candidate key of R" },
      { k: "B", t: "It is always the primary key" },
      { k: "C", t: "It cannot have NULL values" },
      { k: "D", t: "It is a foreign key attribute" }
    ],
    a: "A"
  },
  {
    q: "If a relation is in BCNF, then it is also in:",
    options: [
      { k: "A", t: "Only 1NF" },
      { k: "B", t: "Only 2NF" },
      { k: "C", t: "Only 3NF" },
      { k: "D", t: "1NF, 2NF and 3NF" }
    ],
    a: "D"
  },
  {
    q: "Another name (as per your notes) for weak entity is:",
    options: [
      { k: "A", t: "Parent" },
      { k: "B", t: "Child" },
      { k: "C", t: "Supertype" },
      { k: "D", t: "Candidate" }
    ],
    a: "B"
  },
  {
    q: "A covert channel in databases refers to:",
    options: [
      { k: "A", t: "An encrypted communication path" },
      { k: "B", t: "Unauthorized data flow via shared resources" },
      { k: "C", t: "A backup recovery mechanism" },
      { k: "D", t: "A virtual private network" }
    ],
    a: "B"
  }
  
];