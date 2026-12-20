import { Model, QueryFilter, Types, UpdateQuery } from "mongoose";
import { AbstractDocument } from "./abstract.schema.js";
import { Logger, NotFoundException } from "@nestjs/common";

export abstract class AbstractRepository<TDocument extends AbstractDocument> {
    protected abstract readonly logger:Logger
    constructor(
        protected readonly model:Model<TDocument>
    ){
        
    }

    async create(document:Omit<TDocument,'_id'>):Promise<TDocument>{
        const cretaedDocument = new this.model({
            ...document,
            _id: new Types.ObjectId
        })

        const doc = await cretaedDocument.save() as unknown as TDocument;
        return doc;
    }

    async find(filterQuery:QueryFilter<TDocument>):Promise<TDocument>{
        const document = await this.model.find(filterQuery).lean<TDocument>(true)
        if (!document) {
           throw new NotFoundException("Document Not Found") 
        }
        return document;
    }

    async findOne(filterQuery:QueryFilter<TDocument>):Promise<TDocument>{
        const document = await this.model.findOne(filterQuery).lean<TDocument>(true)
        if (!document) {
           throw new NotFoundException("Document Not Found") 
        }
        return document;
    }

    async findOneAndUpdate(filterQuery:QueryFilter<TDocument>,updateQuery:UpdateQuery<TDocument>):Promise<TDocument>{
        const document = await this.model
        .findOneAndUpdate(filterQuery,updateQuery,{returnDocument:'after'})
        .lean<TDocument>(true);
        
        if (!document) {
           throw new NotFoundException("Document Not Found") 
        }
        return document;
    }

    async findOneAndDelete(filterQuery:QueryFilter<TDocument>):Promise<TDocument>{
        const document = await this.model.findOneAndDelete(filterQuery).lean<TDocument>(true)
        if (!document) {
           throw new NotFoundException("Document Not Found") 
        }
        return document;
    }
}