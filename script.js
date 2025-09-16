let api;

window.extension = {
  setApi: (extApi) => {
    api = extApi;

    // Listen for when user clicks something in the 3D model
    api.viewer.setSelectionChangedCallback(async (selection) => {
      if (!selection.length) return;

      const { modelId, objectId } = selection[0];
      document.getElementById("status").innerText =
        `Clicked element: ${objectId}`;

      // Get the properties of the clicked element
      const props = await api.models.getObjectProperties(modelId, objectId);

      const connectedIds = [];

      if (props.Relationships && props.Relationships.IfcRelConnectsElements) {
        for (const rel of props.Relationships.IfcRelConnectsElements) {
          if (rel.RelatedElement?.ObjectId !== objectId) {
            connectedIds.push(rel.RelatedElement.ObjectId);
          }
          if (rel.RelatingElement?.ObjectId !== objectId) {
            connectedIds.push(rel.RelatingElement.ObjectId);
          }
        }
      }

      // Highlight connected rods/beams
      if (connectedIds.length) {
        api.viewer.setSelection(modelId, connectedIds);
        document.getElementById("status").innerText =
          `Connected elements highlighted: ${connectedIds.length}`;
      }
    });
  }
};
