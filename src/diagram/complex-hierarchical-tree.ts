import { loadCultureFiles } from '../common/culture-loader';
/**
 * Multiple Parent sample
 */

import {
    Diagram, NodeModel, DataBinding, DiagramTools,
    ComplexHierarchicalTree, LayoutOrientation, ConnectorModel, LineDistribution, ConnectionPointOrigin
} from '@syncfusion/ej2-diagrams';
import { DataManager } from '@syncfusion/ej2-data';
import { NumericTextBox, ChangeEventArgs as NumericChangeEventArgs } from '@syncfusion/ej2-inputs';
import * as Data from './diagram-data.json';
import { CheckBox } from '@syncfusion/ej2-buttons';
Diagram.Inject(DataBinding, ComplexHierarchicalTree, LineDistribution);

export interface DataInfo {
    [key: string]: string;
}

//Sets the default values of nodes.
function getNodeDefaults(obj: NodeModel): NodeModel {
    obj.width = 40; obj.height = 40;
    obj.shape = { type: 'Basic', shape: 'Rectangle', cornerRadius: 7 };
    return obj;
}
//Sets the default values of connectors
function getConnectorDefaults(connector: ConnectorModel): ConnectorModel {
    connector.type = 'Orthogonal';
    connector.cornerRadius = 7;
    connector.targetDecorator.height = 7;
    connector.targetDecorator.width = 7;
    connector.style.strokeColor = '#6d6d6d';
    return connector;
}

// tslint:disable-next-line:max-func-body-length
(window as any).default = (): void => {
    loadCultureFiles();
    let diagramCreated: boolean = false;
    //Initializes diagram control
    let diagram: Diagram = new Diagram({
        width: '100%', height: 580,
        //Configrues hierarchical tree layout
        layout: {
            type: 'ComplexHierarchicalTree',
            connectionPointOrigin: ConnectionPointOrigin.DifferentPoint,
            horizontalSpacing: 40, verticalSpacing: 40, orientation: 'TopToBottom',
            margin: { left: 10, right: 0, top: 50, bottom: 0 }
        },
        getNodeDefaults: getNodeDefaults,
        getConnectorDefaults: getConnectorDefaults,
        //Configures data source
        dataSourceSettings: {
            id: 'Name', parentId: 'ReportingPerson',
            dataSource: new DataManager((Data as any).multiParentData),
            //binds the external data with node
            doBinding: (nodeModel: NodeModel, data: DataInfo, diagram: Diagram) => {
                /* tslint:disable:no-string-literal */
                nodeModel.style = { fill: data['fillColor'], strokeWidth: 1, strokeColor: data['border'] };
            }
        },
        //Disables all interactions except zoom/pan
        tool: DiagramTools.ZoomPan,
        snapSettings: { constraints: 0 },
        created: created,
        load: () => {
            if (diagramCreated) {
                setTimeout(() => diagram.fitToPage({ mode: 'Width' }), 100);
            }
        }
    });
    diagram.appendTo('#diagram');
    
    let checkBoxObj: CheckBox = new CheckBox({
        checked: true, label: 'Prevent Connector Overlapping',
        change: () => {
             diagram.layout.connectionPointOrigin = checkBoxObj.checked ? ConnectionPointOrigin.DifferentPoint : ConnectionPointOrigin.SamePoint;
            }
    });
    checkBoxObj.appendTo('#checked');
    function created(): void {
        diagramCreated = true;
        diagram.fitToPage({ mode: 'Width' });
    }
    //Click Event for Appearance of the layout.
    document.getElementById('appearance').onclick = (args: MouseEvent) => {
        let target: HTMLElement = args.target as HTMLElement;
        // custom code start
        let selectedElement: HTMLCollection = document.getElementsByClassName('e-selected-style');
        if (selectedElement.length) {
            selectedElement[0].classList.remove('e-selected-style');
        }
        // custom code end
        if (target.className === 'image-pattern-style') {
            let id: string = target.id;
            let orientation1: string = id.substring(0, 1).toUpperCase() + id.substring(1, id.length);
            diagram.layout.orientation = orientation1 as LayoutOrientation;
            diagram.dataBind();
            diagram.doLayout();
            // custom code start
            target.classList.add('e-selected-style');
            // custom code end
        }
    };
    
    //used NumericTextBox for left margin of the layout.
    let marginLeftObj: NumericTextBox = new NumericTextBox({
        value: diagram.layout.margin.left, step: 1, format: '##.##',
        min: 10, max:120,
        change: (args: NumericChangeEventArgs) => {
            diagram.layout.margin.left = args.value;
            diagram.dataBind();
        }
    });
    marginLeftObj.appendTo('#marginLeft');
    //used NumericTextBox for top margin of the layout.
    let marginTopObj: NumericTextBox = new NumericTextBox({
        value: diagram.layout.margin.top, step: 1, format: '##.##',
        min: 10, max:120,
        change: (args: NumericChangeEventArgs) => {
            diagram.layout.verticalAlignment = 'Top';
            diagram.layout.margin.top = args.value;
            diagram.dataBind();
        }
    });
    marginTopObj.appendTo('#marginTop');
    //used NumericTextBox for horizontalspacing of the layout.
    let horizontalSpacingObj: NumericTextBox = new NumericTextBox({
        value: diagram.layout.horizontalSpacing, step: 1, format: '##.##',
        min: 20, max:60,
        change: (args: NumericChangeEventArgs) => {
            diagram.layout.horizontalSpacing = Number(args.value);
            diagram.dataBind();
        }
    });
    horizontalSpacingObj.appendTo('#horiontal');
    //used NumericTextBox for verticalspacing of the layout.
    let verticalSpacingObj: NumericTextBox = new NumericTextBox({
        value: diagram.layout.verticalSpacing, step: 1, format: '##.##',
        min: 20, max:60,
        change: (args: NumericChangeEventArgs) => {
            diagram.layout.verticalSpacing = Number(args.value);
            diagram.dataBind();
        }
    });
    verticalSpacingObj.appendTo('#vertical');
};

