import ProjectGallery from "./ProjectGallery";

const campusMedia = [
  {
    src: "opennccu/campus-zoom.jpg",
    title: "Pinch to zoom",
    alt: "Two touch points on the map around the main library.",
    video: {
      src: "opennccu/opennccu-zoom.mp4",
      duration: "0:05",
      previewOnView: true,
      description:
        "Two fingers spread to zoom in on the library and its printer and elevator markers, then pinch to return to the campus overview.",
    },
  },
  {
    src: "opennccu/library-photo.jpg",
    title: "Explore campus",
    alt: "Library information with a photograph, opening hours and location on the campus map.",
    video: {
      src: "opennccu/opennccu-campus-map.mp4",
      duration: "0:13",
      description:
        "View the College of Commerce floor plans and locate printers in the library.",
    },
  },
  {
    src: "opennccu/floor-plan-101.jpg",
    title: "Find a classroom",
    alt: "First-floor plan of the General Building showing room 101.",
    video: {
      src: "opennccu/opennccu-classroom-search.mp4",
      duration: "0:12",
      description:
        "Search for room 101 in the General Building, then view the first floor and building details.",
    },
  },
];

export default function CampusMapMedia() {
  return <ProjectGallery width={500} height={964} images={campusMedia} />;
}
