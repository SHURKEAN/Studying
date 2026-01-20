// --- Paste this into Prac1.js (inside window.RAW = [ ... ] ) OR append like: window.RAW.push(...KEYS_ER_NF_QUESTIONS);

const RAW = [
  // ===================== KEYS =====================
  {
    q: "Which one of the following is a set of one or more attributes taken collectively to uniquely identify a record?",
    options: [
      { k: "A", t: "Candidate key" },
      { k: "B", t: "Sub key" },
      { k: "C", t: "Super key" },
      { k: "D", t: "Foreign key" }
    ],
    a: "C"
  },
  {
    q: "Consider attributes ID, CITY and NAME. Which one of this can be considered as a super key?",
    options: [
      { k: "A", t: "NAME" },
      { k: "B", t: "ID" },
      { k: "C", t: "CITY" },
      { k: "D", t: "CITY, ID" }
    ],
    a: "D"
  },
  {
    q: "The subset of a super key is a candidate key under what condition?",
    options: [
      { k: "A", t: "No proper subset is a super key" },
      { k: "B", t: "All subsets are super keys" },
      { k: "C", t: "Subset is a super key" },
      { k: "D", t: "Each subset is a super key" }
    ],
    a: "A"
  },
  {
    q: "A _____ is a property of the entire relation, rather than of the individual tuples in which each tuple is unique.",
    options: [
      { k: "A", t: "Rows" },
      { k: "B", t: "Key" },
      { k: "C", t: "Attribute" },
      { k: "D", t: "Fields" }
    ],
    a: "B"
  },
  {
    q: "Which one of the following attribute can be taken as a primary key?",
    options: [
      { k: "A", t: "Name" },
      { k: "B", t: "Street" },
      { k: "C", t: "Id" },
      { k: "D", t: "Department" }
    ],
    a: "C"
  },
  {
    q: "Which one of the following cannot be taken as a primary key?",
    options: [
      { k: "A", t: "Id" },
      { k: "B", t: "Register number" },
      { k: "C", t: "Dept_id" },
      { k: "D", t: "Street" }
    ],
    a: "D"
  },
  {
    q: "An attribute in a relation is a foreign key if the _______ key from one relation is used as an attribute in that relation.",
    options: [
      { k: "A", t: "Candidate" },
      { k: "B", t: "Primary" },
      { k: "C", t: "Super" },
      { k: "D", t: "Sub" }
    ],
    a: "B"
  },
  {
    q: "The relation with the attribute which is the primary key is referenced in another relation. The relation which has the attribute as a primary key is called ______________",
    options: [
      { k: "A", t: "Referential relation" },
      { k: "B", t: "Referencing relation" },
      { k: "C", t: "Referenced relation" },
      { k: "D", t: "Referred relation" }
    ],
    a: "C"
  },
  {
    q: "The ______ is the one in which the primary key of one relation is used as a normal attribute in another relation.",
    options: [
      { k: "A", t: "Referential relation" },
      { k: "B", t: "Referencing relation" },
      { k: "C", t: "Referenced relation" },
      { k: "D", t: "Referred relation" }
    ],
    a: "B"
  },
  {
    q: "A _________ integrity constraint requires that the values appearing in specified attributes of any tuple in the referencing relation also appear in specified attributes of at least one tuple in the referenced relation.",
    options: [
      { k: "A", t: "Referential" },
      { k: "B", t: "Referencing" },
      { k: "C", t: "Specific" },
      { k: "D", t: "Primary" }
    ],
    a: "A"
  },

  // ===================== EXTENDED E-R FEATURES =====================
  {
    q: "The entity set person is classified as student and employee. This process is called _________",
    options: [
      { k: "A", t: "Generalization" },
      { k: "B", t: "Specialization" },
      { k: "C", t: "Inheritance" },
      { k: "D", t: "Constraint generalization" }
    ],
    a: "B"
  },
  {
    q: "Which relationship is used to represent a specialization entity?",
    options: [
      { k: "A", t: "ISA" },
      { k: "B", t: "AIS" },
      { k: "C", t: "ONIS" },
      { k: "D", t: "WHOIS" }
    ],
    a: "A"
  },
  {
    q: "The refinement from an initial entity set into successive levels of entity subgroupings represents a ________ design process in which distinctions are made explicit.",
    options: [
      { k: "A", t: "Hierarchy" },
      { k: "B", t: "Bottom-up" },
      { k: "C", t: "Top-down" },
      { k: "D", t: "Radical" }
    ],
    a: "C"
  },
  {
    q: "There are similarities between the instructor entity set and the secretary entity set... This process is called",
    options: [
      { k: "A", t: "Commonality" },
      { k: "B", t: "Specialization" },
      { k: "C", t: "Generalization" },
      { k: "D", t: "Similarity" }
    ],
    a: "C"
  },
  {
    q: "If an entity set is a lower-level entity set in more than one ISA relationship, then the entity set has",
    options: [
      { k: "A", t: "Hierarchy" },
      { k: "B", t: "Multilevel inheritance" },
      { k: "C", t: "Single inheritance" },
      { k: "D", t: "Multiple inheritance" }
    ],
    a: "D"
  },
  {
    q: "A _____________ constraint requires that an entity belong to no more than one lower-level entity set.",
    options: [
      { k: "A", t: "Disjointness" },
      { k: "B", t: "Uniqueness" },
      { k: "C", t: "Special" },
      { k: "D", t: "Relational" }
    ],
    a: "A"
  },
  {
    q: "Consider the employee work-team example... the generalization is _____________",
    options: [
      { k: "A", t: "Overlapping" },
      { k: "B", t: "Disjointness" },
      { k: "C", t: "Uniqueness" },
      { k: "D", t: "Relational" }
    ],
    a: "A"
  },
  {
    q: "The completeness constraint may be Total or Partial generalization/specialization. Which is the default?",
    options: [
      { k: "A", t: "Total" },
      { k: "B", t: "Partial" },
      { k: "C", t: "Should be specified" },
      { k: "D", t: "Cannot be determined" }
    ],
    a: "B"
  },
  {
    q: "Functional dependencies are a generalization of",
    options: [
      { k: "A", t: "Key dependencies" },
      { k: "B", t: "Relation dependencies" },
      { k: "C", t: "Database dependencies" },
      { k: "D", t: "None of the mentioned" }
    ],
    a: "A"
  },
  {
    q: "Which of the following is another name for a weak entity?",
    options: [
      { k: "A", t: "Child" },
      { k: "B", t: "Owner" },
      { k: "C", t: "Dominant" },
      { k: "D", t: "All of the mentioned" }
    ],
    a: "A"
  },

  // ===================== NORMAL FORMS =====================
  {
    q: "In the __________ normal form, a composite attribute is converted to individual attributes.",
    options: [
      { k: "A", t: "First" },
      { k: "B", t: "Second" },
      { k: "C", t: "Third" },
      { k: "D", t: "Fourth" }
    ],
    a: "A"
  },
  {
    q: "A table on the many side of a one-to-many or many-to-many relationship must:",
    options: [
      { k: "A", t: "Be in Second Normal Form (2NF)" },
      { k: "B", t: "Be in Third Normal Form (3NF)" },
      { k: "C", t: "Have a single attribute key" },
      { k: "D", t: "Have a composite key" }
    ],
    a: "D"
  },
  {
    q: "Tables in second normal form (2NF):",
    options: [
      { k: "A", t: "Eliminate all hidden dependencies" },
      { k: "B", t: "Eliminate the possibility of insertion anomalies" },
      { k: "C", t: "Have a composite key" },
      { k: "D", t: "Have all non-key fields depend on the whole primary key" }
    ],
    a: "A"
  },
  {
    q: "Which-one of the following statements about normal forms is FALSE?",
    options: [
      { k: "A", t: "BCNF is stricter than 3NF" },
      { k: "B", t: "Lossless, dependency-preserving decomposition into 3NF is always possible" },
      { k: "C", t: "Lossless, dependency-preserving decomposition into BCNF is always possible" },
      { k: "D", t: "Any relation with two attributes is BCNF" }
    ],
    a: "C"
  },
  {
    q: "Functional Dependencies are the types of constraints that are based on______",
    options: [
      { k: "A", t: "Key" },
      { k: "B", t: "Key revisited" },
      { k: "C", t: "Superset key" },
      { k: "D", t: "None of the mentioned" }
    ],
    a: "A"
  },
  {
    q: "Which is a bottom-up approach to database design that examines the relationship between attributes?",
    options: [
      { k: "A", t: "Functional dependency" },
      { k: "B", t: "Database modeling" },
      { k: "C", t: "Normalization" },
      { k: "D", t: "Decomposition" }
    ],
    a: "C"
  },
  {
    q: "Which form simplifies and ensures that there are minimal data aggregates and repetitive groups?",
    options: [
      { k: "A", t: "1NF" },
      { k: "B", t: "2NF" },
      { k: "C", t: "3NF" },
      { k: "D", t: "All of the mentioned" }
    ],
    a: "C"
  },
  {
    q: "Which form has a relation that possesses data about an individual entity?",
    options: [
      { k: "A", t: "2NF" },
      { k: "B", t: "3NF" },
      { k: "C", t: "4NF" },
      { k: "D", t: "5NF" }
    ],
    a: "C"
  },
  {
    q: "Which forms are based on the concept of functional dependency?",
    options: [
      { k: "A", t: "1NF" },
      { k: "B", t: "2NF" },
      { k: "C", t: "3NF" },
      { k: "D", t: "4NF" }
    ],
    a: "C"
  },
  {
    q: "Empdt1(empcode, name, street, city, state, pincode). For any pincode, there is only one city and state. Also, for given street, city and state, there is just one pincode. In normalization terms, empdt1 is a relation in",
    options: [
      { k: "A", t: "1NF only" },
      { k: "B", t: "2NF and hence also in 1NF" },
      { k: "C", t: "3NF and hence also in 2NF and 1NF" },
      { k: "D", t: "BCNF and hence also in 3NF, 2NF and 1NF" }
    ],
    a: "B"
  },

  {
    q: "An ________ is a set of entities of the same type that share the same properties, or attributes.",
    options: [
      { k: "A", t: "Entity set" },
      { k: "B", t: "Attribute set" },
      { k: "C", t: "Relation set" },
      { k: "D", t: "Entity model" }
    ],
    a: "A"
  },
  {
    q: "Entity is a _________",
    options: [
      { k: "A", t: "Object of relation" },
      { k: "B", t: "Present working model" },
      { k: "C", t: "Thing in real world" },
      { k: "D", t: "Model of relation" }
    ],
    a: "C"
  },
  {
    q: "The descriptive property possessed by each entity set is _________",
    options: [
      { k: "A", t: "Entity" },
      { k: "B", t: "Attribute" },
      { k: "C", t: "Relation" },
      { k: "D", t: "Model" }
    ],
    a: "B"
  },
  {
    q: "The function that an entity plays in a relationship is called that entity’s _____________",
    options: [
      { k: "A", t: "Participation" },
      { k: "B", t: "Position" },
      { k: "C", t: "Role" },
      { k: "D", t: "Instance" }
    ],
    a: "C"
  },
  {
    q: "The attribute name could be structured as an attribute consisting of first name, middle initial, and last name. This type of attribute is called",
    options: [
      { k: "A", t: "Simple attribute" },
      { k: "B", t: "Composite attribute" },
      { k: "C", t: "Multivalued attribute" },
      { k: "D", t: "Derived attribute" }
    ],
    a: "B"
  },
  {
    q: "The attribute AGE is calculated from DATE_OF_BIRTH. The attribute AGE is",
    options: [
      { k: "A", t: "Single valued" },
      { k: "B", t: "Multi valued" },
      { k: "C", t: "Composite" },
      { k: "D", t: "Derived" }
    ],
    a: "D"
  },
  {
    q: "Not applicable condition can be represented in relation entry as",
    options: [
      { k: "A", t: "NA" },
      { k: "B", t: "0" },
      { k: "C", t: "NULL" },
      { k: "D", t: "Blank Space" }
    ],
    a: "C"
  },
  {
    q: "Which of the following can be a multivalued attribute?",
    options: [
      { k: "A", t: "Phone_number" },
      { k: "B", t: "Name" },
      { k: "C", t: "Date_of_birth" },
      { k: "D", t: "All of the mentioned" }
    ],
    a: "A"
  },
  {
    q: "Which of the following is a single valued attribute",
    options: [
      { k: "A", t: "Register_number" },
      { k: "B", t: "Address" },
      { k: "C", t: "SUBJECT_TAKEN" },
      { k: "D", t: "Reference" }
    ],
    a: "A"
  },
  {
    q: "In a relation between the entities, the type and condition of the relation should be specified. That is called as ______ attribute.",
    options: [
      { k: "A", t: "Descriptive" },
      { k: "B", t: "Derived" },
      { k: "C", t: "Recursive" },
      { k: "D", t: "Relative" }
    ],
    a: "A"
  },

  // ===================== RELATIONAL DATABASE AND DATABASE SCHEMA =====================
  {
    q: "A relational database consists of a collection of",
    options: [
      { k: "A", t: "Tables" },
      { k: "B", t: "Fields" },
      { k: "C", t: "Records" },
      { k: "D", t: "Keys" }
    ],
    a: "A"
  },
  {
    q: "A ________ in a table represents a relationship among a set of values.",
    options: [
      { k: "A", t: "Column" },
      { k: "B", t: "Key" },
      { k: "C", t: "Row" },
      { k: "D", t: "Entry" }
    ],
    a: "C"
  },
  {
    q: "The term _______ is used to refer to a row.",
    options: [
      { k: "A", t: "Attribute" },
      { k: "B", t: "Tuple" },
      { k: "C", t: "Field" },
      { k: "D", t: "Instance" }
    ],
    a: "B"
  },
  {
    q: "The term attribute refers to a ___________ of a table.",
    options: [
      { k: "A", t: "Record" },
      { k: "B", t: "Column" },
      { k: "C", t: "Tuple" },
      { k: "D", t: "Key" }
    ],
    a: "B"
  },
  {
    q: "For each attribute of a relation, there is a set of permitted values, called the ________ of that attribute.",
    options: [
      { k: "A", t: "Domain" },
      { k: "B", t: "Relation" },
      { k: "C", t: "Set" },
      { k: "D", t: "Schema" }
    ],
    a: "A"
  },
  {
    q: "Database __________ is the logical design of the database, and the database _______ is a snapshot of the data in the database at a given instant in time.",
    options: [
      { k: "A", t: "Instance, Schema" },
      { k: "B", t: "Relation, Schema" },
      { k: "C", t: "Relation, Domain" },
      { k: "D", t: "Schema, Instance" }
    ],
    a: "D"
  },
  {
    q: "Course(course_id, sec_id, semester). Here the course_id, sec_id and semester are __________ and course is a _________",
    options: [
      { k: "A", t: "Relations, Attribute" },
      { k: "B", t: "Attributes, Relation" },
      { k: "C", t: "Tuple, Relation" },
      { k: "D", t: "Tuple, Attributes" }
    ],
    a: "B"
  },
  {
    q: "Department (dept name, building, budget) and Employee (employee_id, name, dept name, salary). Using common attributes in relation schema is one way of relating ___________ relations.",
    options: [
      { k: "A", t: "Attributes of common" },
      { k: "B", t: "Tuple of common" },
      { k: "C", t: "Tuple of distinct" },
      { k: "D", t: "Attributes of distinct" }
    ],
    a: "A"
  },
  {
    q: "A domain is atomic if elements of the domain are considered to be ____________ units.",
    options: [
      { k: "A", t: "Different" },
      { k: "B", t: "Indivisible" },
      { k: "C", t: "Constant" },
      { k: "D", t: "Divisible" }
    ],
    a: "B"
  },
  {
    q: "The tuples of the relations can be of ________ order.",
    options: [
      { k: "A", t: "Any" },
      { k: "B", t: "Same" },
      { k: "C", t: "Sorted" },
      { k: "D", t: "Constant" }
    ],
    a: "A"
  }
];

// Example append usage:
// window.RAW = window.RAW || [];
// window.RAW.push(...KEYS_ER_NF_QUESTIONS);
