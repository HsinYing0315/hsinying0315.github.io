import ProjectGallery from "./ProjectGallery";

const fishImage = "projects/deepfish-7623_F2_f000470.jpg";

export default function CourseProjects() {
  return (
    <div>
      <article className="entry" id="embracehand">
        <h3>EmbraceHand</h3>
        <p className="project-tags">
          <span>Course project</span>
          <span>Virtual Reality Haptic Interactions</span>
        </p>
        <p>
          Two teammates and I developed a wearable prototype that reproduces
          touch during a virtual hug. When a participant pats or strokes a
          virtual penguin, a padded robotic palm mirrors the gesture on the
          participant’s back.
        </p>
        <ProjectGallery
          width={1200}
          height={800}
          images={[
            {
              src: "projects/penguin-embrace.jpg",
              title: "The virtual penguin",
              alt: "A full-body render of the penguin with both flippers outstretched.",
            },
            {
              src: "projects/penguin-detail.jpg",
              title: "Penguin model detail",
              alt: "A close-up of the penguin’s head and flipper against a pale blue background.",
            },
          ]}
        >
          Two renders of the penguin from our{" "}
          <a
            className="accent-link"
            href="https://github.com/HsinYing0315/HuggingScene"
          >
            Unity prototype
          </a>
          . Model by ithappy.
        </ProjectGallery>
        <p>
          We used hand movement and wrist rotation to distinguish pats from
          strokes. A servo motor raises and lowers the palm for a pat. A DC
          motor moves it along a flexible track for a stroke.
        </p>
        <p>
          In testing, the system sometimes misclassified rapid gestures. Limited
          motor torque and an unstable track made it difficult to control
          contact pressure.
        </p>
        <p className="tech">
          Unity, Meta Quest 2, Meta Interaction SDK, hand tracking, wearable
          haptics
        </p>
      </article>
      <article className="entry" id="side-projects">
        <h3>Underwater Fish Segmentation with Lightweight Adapters</h3>
        <p className="project-tags">
          <span>Course project</span>
          <span>Advanced Innovative Information Technology</span>
        </p>
        <p>
          I trained a lightweight adapter to identify the pixels belonging to
          fish in underwater images. On 186 DeepFish test images, the model
          achieved 77.09% intersection over union (IoU) and 84.71% recall.
        </p>
        <ProjectGallery
          width={1920}
          height={1080}
          images={[
            {
              src: fishImage,
              title: "Original Image",
              alt: "A large fish swims past a reef with a smaller striped fish in the background.",
            },
            {
              src: "projects/deepfish-7623_F2_f000470-mask.png",
              title: "Ground Truth",
              alt: "The two fish appear as white silhouettes on a black background.",
            },
            {
              src: fishImage,
              mask: "projects/deepfish-7623_F2_f000470-prediction.png",
              title: "Model Prediction",
              alt: "The model highlights the large fish and part of the smaller striped fish in coral.",
            },
          ]}
        >
          Ground truth in white, model prediction in coral. Image and mask from{" "}
          <a href="https://alzayats.github.io/DeepFish/">DeepFish</a>, Saleh et
          al. (2020) ·{" "}
          <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
        </ProjectGallery>
        <p>
          Training the adapter and segmentation head improved IoU by 5.42
          percentage points and used 97.2% fewer trainable parameters than
          fine-tuning the final transformer block.
        </p>
        <h4>Model and evaluation</h4>
        <p>
          I kept the DINO ViT-S/8 encoder frozen and trained only the residual
          adapter and segmentation head, a total of 49,985 parameters. The
          adapter compressed each 384-dimensional feature vector to 64
          dimensions before projecting it back to 384.
        </p>
        <p>
          I used the official FishSeg split of 310 training, 124 validation, and
          186 test images. I preserved image aspect ratios and excluded padding
          from the loss and evaluation metrics. Additional baselines included
          training only the segmentation head and training a U-Net with a
          pretrained ResNet-18 encoder.
        </p>
        <p className="tech">
          Computer vision, semantic segmentation, DINO ViT-S/8, residual
          adapters, DeepFish
        </p>
      </article>
    </div>
  );
}
