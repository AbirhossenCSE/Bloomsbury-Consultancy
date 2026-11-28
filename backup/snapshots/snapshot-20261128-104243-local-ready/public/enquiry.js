import { createFormStore, FORM_ERROR } from '/js/wix/form-store.js';

const store = createFormStore({formId:'a808a10a-897d-43f0-b56e-b47c8469ce52'});
const form=document.querySelector('#enquiry');
const fields=document.querySelector('#fields');
const status=document.querySelector('#status');
const submit=form.querySelector('button');
const submitLabel = submit.querySelector('[data-submit-label]');
const controls=new Map();


const successDialog = document.querySelector('#enquiry-success');
let successShown = false;
let previousDialogFocus = null;
function showSuccess(outcome) {
  status.textContent = 'Thank you. Your enquiry has been received.';
  if (successShown) return;
  successShown = true;
  previousDialogFocus = document.activeElement;
  if (successDialog && typeof successDialog.showModal === 'function') {
    successDialog.showModal();
  } else if (successDialog) {
    successDialog.setAttribute('open', '');
    successDialog.querySelector('button')?.focus();
  }
}
successDialog?.addEventListener('close', () => {
  requestAnimationFrame(() => {
    const heading = form.closest('.form-card')?.querySelector('h2');
    if (previousDialogFocus?.isConnected && previousDialogFocus.getClientRects().length && !previousDialogFocus.disabled) {
      previousDialogFocus.focus();
    } else if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus();
    }
  });
});
successDialog?.querySelectorAll('form[method="dialog"]').forEach(closeForm => {
  closeForm.addEventListener('submit', event => {
    event.preventDefault();
    if (typeof successDialog.close === 'function' && successDialog.open) successDialog.close();
    else successDialog.removeAttribute('open');
  });
});

function addField(field) {
  const row=document.createElement('div');
  row.className='field';
  const label=document.createElement('label');
  label.htmlFor=field.target;
  label.textContent=(field.target.startsWith('broad_reason_for_enquiry')?'Brief outline of your enquiry':field.label)+(field.required?' *':' (optional)');
  const tag={textarea:'textarea',select:'select'}[field.control] || 'input';
  const control=document.createElement(tag);
  control.name=control.id=field.target;
  control.required=field.required;
  if(tag==='input') control.type=field.control==='email'?'email':'text';
  if(field.validation?.maxLength) control.maxLength=field.validation.maxLength;
  if(field.placeholder) control.placeholder=field.placeholder;
  if(tag==='select'){
    control.add(new Option('Select an option',''));
    for(const choice of field.choices) control.add(new Option(choice.label,choice.value));
  }
  const error=document.createElement('p');
  error.className='error';
  error.id=field.target+'-error';
  error.hidden=true;
  control.setAttribute('aria-describedby',error.id);
  row.append(label);
  row.append(control,error);
  fields.append(row);
  controls.set(field.target,{control,error});
}

function render(state){
  const {form: schema,errors,values,closed,loading,outcome,step}=state;
  const formError=errors?.[FORM_ERROR];
  status.textContent=formError || (loading?(schema?'Sending enquiry…':'Loading enquiry form…'):'');
  form.setAttribute('aria-busy',String(loading));
  if(outcome || closed){
    fields.hidden=true;
    submit.hidden=true;
    if(outcome?.submission && outcome.action !== 'CHECKOUT'){showSuccess(outcome);return;}
    if(outcome?.url){location.assign(outcome.url);return;}
    status.textContent=outcome?.message || (closed?(schema?.disabledMessage || 'The form is currently closed. Please contact us by email.'):'Thank you. Your enquiry has been received.');
    return;
  }
  if(!schema){
    submit.hidden=true;
    if(!loading && formError) form.dispatchEvent(new Event('enquiry:unavailable'));
    return;
  }
  if (form.dataset.ready !== 'true') {
    form.dataset.ready = 'true';
    form.dispatchEvent(new Event('enquiry:ready'));
  }
  const active=schema.fields.filter(field=>field.stepId===schema.steps[step]?.id && !field.target.startsWith("urgent_deadline"));
  const current=active.map(field=>field.target).join('|');
  if(current!==[...controls.keys()].join('|')){
    fields.replaceChildren();
    controls.clear();
    for(const field of active) addField(field);
  }
  for(const [target,{control,error}] of controls){
    const value=values[target] ?? '';
    if(control.value!==value) control.value=value;
    const message=errors[target] || '';
    const requiredMessage = target.startsWith('name_') ? 'Enter your name.'
      : target.startsWith('broad_reason_for_enquiry') ? 'Enter a brief outline of your enquiry.' : message;
    error.textContent = message && !value ? requiredMessage : message;
    error.hidden=!message;
    control.setAttribute('aria-invalid',String(Boolean(message)));
  }
  submit.hidden=false;
  submit.disabled=loading;
  submitLabel.textContent=step<schema.steps.length-1?(schema.nextText || 'Continue'):'Send enquiry';
}
form.addEventListener('input',event=>{if(event.target.name) store.setValue(event.target.name,event.target.value);});
form.addEventListener('focusout',event=>{if(event.target.name) store.validate(event.target.name);});
form.addEventListener('submit',event=>{
  event.preventDefault();
  const {form:schema,step,loading}=store.getState();
  if(!schema || loading) return;
  if(step<schema.steps.length-1) store.next(event); else store.submit(event);
});

// Carry an explicit service choice into the existing Wix form store.
const serviceLabels = {
  assessment: 'Assessment and Written Advice',
  project: 'Practical Advisory Support',
  retained: 'Retained Advisory Support',
  faith: 'Private advisory support for Muslim clients'
};
const serviceKey = new URLSearchParams(location.search).get('service');
const requestedService = Object.hasOwn(serviceLabels, serviceKey) ? serviceLabels[serviceKey] : null;
let servicePrefilled = false;
if (requestedService) {
  const notice = document.createElement('div');
  notice.className = 'selected-service';
  notice.setAttribute('role', 'status');
  const heading = document.createElement('strong');
  heading.textContent = 'Service of interest';
  const description = document.createElement('span');
  description.textContent = serviceKey === 'faith'
    ? 'Request a quote for ' + requestedService + '.'
    : requestedService + '. You may change this selection in the form below.';
  notice.append(heading, description);
  document.querySelector('.form-card h2')?.after(notice);
  store.subscribe(state => {
    if (servicePrefilled || !state.form) return;
    const field = state.form.fields.find(item => item.target === 'service_of_interest_nibpcf');
    const choice = field?.choices?.find(item => item.label === requestedService);
    if (!choice) {
      if (serviceKey !== 'faith') return;
      const outline = state.form.fields.find(item => item.control === 'textarea');
      if (!outline) return;
      servicePrefilled = true;
      if (!state.values?.[outline.target]) {
        store.setValue(outline.target, 'I would like a quote for private advisory support for Muslim clients. ');
      }
      return;
    }
    servicePrefilled = true;
    if (!state.values?.[field.target]) store.setValue(field.target, choice.value);
  });
  form.addEventListener('input', event => {
    if (serviceKey !== 'faith' && event.target.name === 'service_of_interest_nibpcf') {
      const selected = event.target.selectedOptions?.[0]?.textContent;
      description.textContent = event.target.value ? selected + '. You may change this selection below.' : 'Select a service below, or leave this optional field blank.';
    }
  });
}

store.subscribe(render);
render(store.getState());
store.start();