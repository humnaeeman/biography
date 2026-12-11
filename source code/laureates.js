let params = new URLSearchParams(window.location.search);
let laureate = params.get("laureate");

let details = document.getElementById("laureate-details");
let laureateData = {

    physics: {
        title: "Physics Laureate: Francis Halzen",
        image: "images/slide3.jpeg",
        description: `
    <p>
        <b>Awarded for outstanding contributions to the field of physics.</b>
        <br>
        Francis Halzen is best known for his leadership on the IceCube Neutrino Observatory at the South Pole and the discovery of high-energy neutrinos from outer space.
    </p>

    <h2>Key Discoveries & Contributions</h2>

    <b>High-energy cosmic neutrinos:</b>
    <p>IceCube detected extremely high-energy neutrinos originating outside our solar system, earning first strong evidence in 2013.</p>

    <b>Particle accelerators:</b>
    <p>The detections offered clues about violent space environments, such as supermassive black holes in active galaxies.</p>

    <b>Milky Way neutrinos:</b>
    <p>IceCube also detected neutrinos coming from within our own Milky Way galaxy.</p>

    <b>Using Antarctic ice as a detector:</b>
    <p>Proposed by Halzen in 1988, the observatory uses deep South Pole ice to detect faint flashes of light produced when neutrinos interact with matter.</p>
`
 },
      chemistry: {
        title: "Chemistry Laureates: Henri B. Kagan & Kenso Soai",
        image: "images/slide2.jpeg",
         description: `
            <h2>The Laureates</h2>

            <b>Henri B. Kagan</b>
            <p>Affiliation: Université Paris-Sud, France</p>
            <p>Prize Share: 1/2</p>

            <b>Kenso Soai</b>
            <p>Affiliation: Tokyo University of Science, Japan</p>
            <p>Prize Share: 1/2</p>

            <h2>Significance of Their Work</h2>

            <b>Solving a Century-Old Mystery:</b>
            <p>Many biological molecules exist in two mirror-image forms, a property known as chirality. Kagan and Soai helped explain how one mirror-image form can become dominant, a phenomenon known as homochirality.</p>

            <b>Non-Linear Effects:</b>
            <p>Henri B. Kagan demonstrated how a catalyst containing a slight imbalance of mirror-image forms can produce a much stronger imbalance in the resulting chemical product.</p>

            <b>Asymmetric Autocatalysis:</b>
            <p>Kenso Soai discovered reactions in which a chiral molecule acts as its own catalyst, amplifying a tiny initial asymmetry into an almost pure single mirror-image product.</p>

            <b>Impact on Medicine:</b>
            <p>Mirror-image forms of a drug can have different effects. These methods help chemists selectively manufacture pharmaceuticals with the desired molecular form.</p>
        `
        },

    medicine: {
        title: "Medicine Laureates: Karl Deisseroth, Peter Hegemann & Georg Nagel",
        image: "images/slide4.jpeg",

        description: `
            <p>
                <b>Awarded for their discoveries concerning light-gated ion channels and optogenetics.</b>
                <br>
                The 2026 Nobel Prize in Physiology or Medicine was jointly awarded to Karl Deisseroth, Peter Hegemann and Georg Nagel for discoveries that transformed neuroscience by making it possible to control nerve cell activity using light.
            </p>

            <h2>The Laureates</h2>

            <b>Karl Deisseroth:</b>
            <p>Affiliation: Stanford University and Howard Hughes Medical Institute, USA.</p>
            <p>Prize Share: 1/3</p>

            <b>Peter Hegemann:</b>
            <p>Affiliation: Humboldt University of Berlin, Germany.</p>
            <p>Prize Share: 1/3</p>

            <b>Georg Nagel:</b>
            <p>Affiliation: University of Würzburg, Germany.</p>
            <p>Prize Share: 1/3</p>

            <h2>Significance of Their Work</h2>

            <b>Discovering Light-Sensitive Proteins:</b>
            <p>Peter Hegemann and Georg Nagel discovered channelrhodopsin, a light-sensitive protein found in single-celled green algae. When exposed to light, this protein allows ions to flow through cell membranes and produces electrical signals.</p>

            <b>Turning Light into a Brain Switch:</b>
            <p>Karl Deisseroth introduced these light-sensitive proteins into nerve cells, demonstrating that light could control the activity of specific neurons.</p>

            <b>Revolutionizing Neuroscience:</b>
            <p>This technique, known as optogenetics, allows scientists to study how specific brain circuits influence memory, emotions and behaviour.</p>

            <b>Medical Applications:</b>
            <p>Optogenetics is opening new research possibilities for neurological conditions. Scientists are also exploring its potential in vision restoration for people with certain retinal diseases.</p>
        `
    },

    peace: {
        title: "Peace Laureate: Navanethem “Navi” Pillay",
        image: "images/slide5.jpeg",

        description: `
            <p>
                <b>Awarded for her efforts to promote peace and international law.</b>
                <br>
                Navanethem “Navi” Pillay is a South African jurist recognized for her lifelong commitment to human rights, international justice and accountability under the law.
            </p>

            <h2>The Laureate</h2>

            <b>Navanethem “Navi” Pillay</b>
            <p>Nationality: South African</p>
            <p>Profession: Jurist</p>
            <p>Former Roles: UN High Commissioner for Human Rights and International Criminal Court (ICC) judge.</p>
            <p>Prize Share: 1/1</p>

            <h2>Key Contributions Recognized</h2>

            <b>Legal and Human Rights Career:</b>
            <p>Pillay broke important barriers by becoming Natal's first female defence attorney during apartheid and South Africa's first Black female High Court judge. Her legal career included defending political prisoners and standing up for human rights.</p>

            <b>International Justice and Tribunals:</b>
            <p>She served as president of the UN International Criminal Tribunal for Rwanda, an International Criminal Court judge, UN High Commissioner for Human Rights and an ad hoc judge of the International Court of Justice.</p>

            <b>Justice for Victims:</b>
            <p>During her work at the Rwanda Tribunal, she contributed to establishing the recognition of sexual violence as a possible act of genocide under international law.</p>

            <b>Promoting International Law:</b>
            <p>Her work has focused on protecting human rights, strengthening international justice and ensuring that those responsible for serious violations are held accountable.</p>
        `
       },

    literature: {
        title: "Literature Laureate: Anne Carson",
        image: "images/slide6.jpeg",

        description: `
            <p>
                <b>Awarded for her bold and inventive literary work, which brings classical traditions into dialogue with contemporary literature.</b>
                <br>
                Anne Carson is a Canadian poet, essayist, classicist and translator. Her writing combines ancient Greek and Latin literature with modern ideas, creating unique forms of poetry, prose and storytelling.
            </p>

            <h2>The Laureate</h2>

            <b>Anne Carson</b>
            <p>Nationality: Canadian</p>
            <p>Profession: Poet, Essayist, Classicist and Translator</p>
            <p>Prize Share: 1/1</p>

            <h2>Key Contributions & Notable Works</h2>

            <b>Blending Antiquity with Modern Forms:</b>
            <p>With her background in Classics, Carson connects ancient Greek and Latin texts with contemporary language, critical theory and modern themes. Her work introduces classical literature to readers in fresh and imaginative ways.</p>

            <b>Genre-Defying Books:</b>
            <p>Her books often combine poetry, prose, essays and visual art. Some of her notable works include <i>Autobiography of Red</i>, a novel in verse inspired by Greek mythology, <i>Eros the Bittersweet</i>, <i>Float</i> and <i>Nox</i>, an experimental book created as an elegy for her brother.</p>

            <b>Groundbreaking Translations:</b>
            <p>Carson has translated ancient Greek poets and playwrights, including Sappho, Sophocles and Euripides. Her translations are valued as creative literary works in their own right.</p>

            <b>Influence on Contemporary Literature:</b>
            <p>By combining classical scholarship with experimental writing, Carson has challenged traditional literary boundaries and influenced how poetry, translation and storytelling can be presented.</p>
        `
        },

    economics: {
        title: "Economics Laureates: Robert E. Hall & Michael Woodford",
        image: "images/slide7.jpeg",

        description: `
            <p>
                <b>Awarded for their work on the microeconomic foundations of macroeconomic stabilisation.</b>
                <br>
                The 2026 Sveriges Riksbank Prize in Economic Sciences in Memory of Alfred Nobel was jointly awarded to Robert E. Hall and Michael Woodford. Their research helped improve economic models used to understand and stabilise the economy.
            </p>

            <h2>The Laureates</h2>

            <b>Robert E. Hall</b>
            <p>Affiliation: Stanford University, USA.</p>
            <p>Prize Share: 1/2</p>

            <b>Michael Woodford</b>
            <p>Affiliation: Columbia University, USA.</p>
            <p>Prize Share: 1/2</p>

            <h2>Significance of Their Work</h2>

            <b>Building Better Economic Models:</b>
            <p>Hall and Woodford helped rebuild macroeconomic models by connecting the overall economy to the everyday decisions of individual households and businesses. This approach improved how economists understand economic changes and business cycles.</p>

            <b>Household Spending and Expectations — Robert E. Hall:</b>
            <p>Hall demonstrated that household spending decisions depend not only on current income but also on expectations about future income. His research showed why changes in consumption are difficult to predict and why future expectations matter in economic modelling.</p>

            <b>Modern Central Banking — Michael Woodford:</b>
            <p>Woodford developed an influential framework explaining how interest rates, business pricing decisions and public expectations affect the economy. His work highlighted the importance of clear communication by central banks when setting monetary policy.</p>

            <b>Stabilising the Economy:</b>
            <p>Their research laid important foundations for New Keynesian economic models, which help policymakers understand inflation, economic downturns and how well-timed fiscal and monetary policies can reduce economic fluctuations.</p>
        `
    }




};

if (laureate === "medicine") {
    document.getElementById("laureate-image").style.width = "55%";
      document.getElementById("laureate-image").style.marginTop = "35px";
}
let selectedLaureate = laureateData[laureate];

if (selectedLaureate) {

    document.getElementById("laureate-name").innerHTML = selectedLaureate.title;

    document.getElementById("laureate-image").src = selectedLaureate.image;

    document.getElementById("laureate-description").innerHTML = selectedLaureate.description;

}