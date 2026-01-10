

async function fetchData() {
    try {
        const sectionElement = document.getElementById("sectionContent")
        const name = document.getElementById("inputText").value.toLowerCase();
        if(!name){
            sectionElement.innerHTML = `<p>Please enter a word to search.</p>`
            return;
            
        }
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${name}`);
         if(!response.ok){
            throw new Error("Could not find word.please try again");
            
        }
        const data = await response.json()
         const word = data[0].word;
        const phonetic = data[0].phonetic;

        const wordMeaning = data[0].meanings
         let html = 
        `
        <h3>${word}</h3>
        <p>${phonetic}</p>

        ` 

      wordMeaning.forEach(meaning => {
      html += `<h4>${meaning.partOfSpeech}</h4>`;
      meaning.definitions.forEach(def => {
        html += `<li>${def.definition}</li>`;
        if (def.example) {
                    html += `<p><em>Example:</em> ${def.example}</p>`;
                }
      });
    });

    sectionElement.innerHTML = html;
    } catch (error) {
        document.getElementById("sectionContent").innerHTML =
        `
        <p>${error.message}</p>
        
        `
        
    }
    
}
