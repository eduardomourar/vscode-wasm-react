import { App } from 'cdktn';
import { CdkWorkshopStack } from '../lib/cdk-workshop-stack';

const app = new App();
new CdkWorkshopStack(app, 'CdkWorkshop', { region: 'us-east-1' });
app.synth();
